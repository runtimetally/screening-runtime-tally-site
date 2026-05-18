"use client";

import { roleLabels } from "@/lib/services/auth-service";
import type { AccountRole } from "@/lib/types";
import { useDemo } from "@/components/demo-provider";

const roles: AccountRole[] = [
  "public-visitor",
  "registered-outsider",
  "payer-main-contact",
  "additional-contact",
  "insider-simulation",
  "support-admin"
];

export function RoleSwitcher() {
  const { role, setRole } = useDemo();

  return (
    <div className="card" aria-label="Demo role switcher">
      <div className="status-row">
        <span className="badge badge-warning">Demo only</span>
        <strong>Role switcher</strong>
      </div>
      <p className="tiny">
        This prototype uses mock roles instead of real credentials. Production auth would require
        verified sessions and role-based access controls.
      </p>
      <label className="field">
        <span>Viewing as</span>
        <select
          className="select"
          value={role}
          onChange={(event) => setRole(event.target.value as AccountRole)}
        >
          {roles.map((item) => (
            <option key={item} value={item}>
              {roleLabels[item]}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
