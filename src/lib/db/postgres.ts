import { Pool } from "pg";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { ContactInquiryInput } from "@/lib/validation/contact";

declare global {
  // eslint-disable-next-line no-var
  var __triorraPgPool: Pool | undefined;
}

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;

  if (!global.__triorraPgPool) {
    global.__triorraPgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
      ssl:
        process.env.DATABASE_SSL === "true"
          ? { rejectUnauthorized: false }
          : undefined,
    });
  }

  return global.__triorraPgPool;
}

const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS contact_inquiries (
    id UUID PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(254) NOT NULL,
    company_name VARCHAR(160),
    service_required VARCHAR(100) NOT NULL,
    project_budget VARCHAR(80),
    message TEXT NOT NULL,
    ip_address VARCHAR(64),
    user_agent TEXT,
    status VARCHAR(32) NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`;

export interface PersistedInquiryResult {
  id: string;
  storage: "postgresql" | "local-jsonl";
}

export async function saveContactInquiry(
  payload: ContactInquiryInput,
  metadata: { ipAddress: string; userAgent: string }
): Promise<PersistedInquiryResult> {
  const id = crypto.randomUUID();
  const pool = getPool();

  if (pool) {
    const client = await pool.connect();
    try {
      await client.query(CREATE_TABLE_SQL);
      await client.query(
        `
          INSERT INTO contact_inquiries (
            id,
            full_name,
            email,
            company_name,
            service_required,
            project_budget,
            message,
            ip_address,
            user_agent
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `,
        [
          id,
          payload.fullName,
          payload.email,
          payload.companyName || null,
          payload.serviceRequired,
          payload.projectBudget || null,
          payload.message,
          metadata.ipAddress,
          metadata.userAgent,
        ]
      );
      return { id, storage: "postgresql" };
    } finally {
      client.release();
    }
  }

  // Safe local file fallback when DATABASE_URL is not configured yet (dev/demo mode)
  const dataDir = path.join(process.cwd(), "data");
  await fs.mkdir(dataDir, { recursive: true });
  const record = {
    id,
    fullName: payload.fullName,
    email: payload.email,
    companyName: payload.companyName || null,
    serviceRequired: payload.serviceRequired,
    projectBudget: payload.projectBudget || null,
    message: payload.message,
    ipAddress: metadata.ipAddress,
    createdAt: new Date().toISOString(),
  };
  await fs.appendFile(
    path.join(dataDir, "contact-inquiries.jsonl"),
    `${JSON.stringify(record)}\n`,
    "utf8"
  );

  return { id, storage: "local-jsonl" };
}
