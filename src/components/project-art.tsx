import type { Project } from "@/content/site";
import { cn } from "@/lib/utils";

function alpha(hex: string, opacity: number) {
  const clean = hex.replace("#", "");
  const value =
    clean.length === 3
      ? clean.split("").map((char) => char + char).join("")
      : clean;
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

type ArtProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  compact?: boolean;
};

/**
 * Every project image is drawn in code — no image files.
 * Each composition uses the project's colour tokens from site.ts.
 */
export function ProjectArt({ project, className, compact = false }: ArtProps) {
  const { colors } = project;

  return (
    <div
      className={cn("art art-noise", className)}
      style={{ backgroundColor: colors.bg, color: colors.ink }}
      aria-hidden="true"
    >
      {compact ? (
        <CompactArt project={project} />
      ) : (
        <>
          {project.art === "bank" && <BankArt project={project} />}
          {project.art === "loan" && <LoanArt project={project} />}
          {project.art === "blood" && <BloodArt project={project} />}
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Compact phone thumbnail                                           */
/* ------------------------------------------------------------------ */

function CompactArt({ project }: { project: Project }) {
  const { colors } = project;
  const line = alpha(colors.ink, 0.16);

  return (
    <div
      className="absolute inset-[4.5cqw] flex flex-col border p-[4.5cqw]"
      style={{ borderColor: line }}
    >
      <div className="flex items-center justify-between">
        <span className="art-label" style={{ color: alpha(colors.ink, 0.55) }}>
          {project.name}
        </span>
        <span className="art-label" style={{ color: alpha(colors.ink, 0.4) }}>
          {project.year} / {project.sector.split(" / ")[0]}
        </span>
      </div>

      {project.art === "bank" && (
        <div className="relative flex flex-1 flex-col justify-center">
          <span
            className="art-label"
            style={{ color: alpha(colors.ink, 0.45) }}
          >
            Total balance
          </span>
          <p className="mt-[1cqw] text-[11cqw] font-medium leading-[0.9] tracking-[-0.05em]">
            ₹2,48,360
          </p>
          <div className="mt-[3cqw] grid grid-cols-3 gap-[1.6cqw]">
            {[
              ["Accounts", "04"],
              ["Pending", "02"],
              ["Alerts", "00"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border p-[1.6cqw]"
                style={{ borderColor: line }}
              >
                <span
                  className="art-label block"
                  style={{ color: alpha(colors.ink, 0.45) }}
                >
                  {label}
                </span>
                <span className="text-[3.8cqw] font-medium leading-none">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <p
            className="mt-[3cqw] inline-flex w-fit items-center gap-[1cqw] rounded-full px-[2.2cqw] py-[1cqw] text-[1.9cqw]"
            style={{ backgroundColor: colors.accent, color: colors.bg }}
          >
            Dual-PIN transfers on
          </p>
        </div>
      )}

      {project.art === "loan" && (
        <div className="relative flex flex-1 items-center justify-between gap-[3cqw]">
          <div>
            <span className="art-label" style={{ color: colors.accent }}>
              Random forest · 87.4%
            </span>
            <p className="mt-[0.6cqw] text-[13cqw] font-medium leading-[0.85] tracking-[-0.06em]">
              Approved<span style={{ color: colors.accent }}>.</span>
            </p>
            <p
              className="mt-[1.4cqw] max-w-[30cqw] text-[1.9cqw] leading-[1.4]"
              style={{ color: alpha(colors.ink, 0.6) }}
            >
              Income, credit and existing EMIs, explained.
            </p>
          </div>
          <div className="flex h-[26cqw] items-end gap-[1cqw]">
            {[42, 58, 74, 90].map((height, index) => (
              <span
                key={index}
                className="w-[2.4cqw] rounded-t-[0.3cqw]"
                style={{
                  height: `${height}%`,
                  backgroundColor:
                    index === 3 ? colors.accent : alpha(colors.ink, 0.18),
                }}
              />
            ))}
          </div>
        </div>
      )}

      {project.art === "blood" && (
        <div className="relative flex flex-1 flex-col justify-center">
          <div className="grid grid-cols-4 gap-[1.4cqw]">
            {[
              ["O+", "24"],
              ["O−", "06"],
              ["A+", "31"],
              ["A−", "09"],
              ["B+", "18"],
              ["B−", "04"],
              ["AB+", "11"],
              ["AB−", "02"],
            ].map(([group, units], index) => (
              <div
                key={group}
                className="border p-[1.4cqw]"
                style={{
                  borderColor: index === 1 ? colors.accent : line,
                  backgroundColor:
                    index === 1 ? alpha(colors.accent, 0.12) : undefined,
                }}
              >
                <span className="block text-[3.2cqw] font-medium leading-none">
                  {group}
                </span>
                <span
                  className="mt-[0.6cqw] block text-[1.7cqw]"
                  style={{ color: alpha(colors.ink, 0.55) }}
                >
                  {units} units
                </span>
              </div>
            ))}
          </div>
          <p
            className="mt-[2.4cqw] flex items-center gap-[1.2cqw] text-[1.9cqw]"
            style={{ color: alpha(colors.ink, 0.6) }}
          >
            <span
              className="size-[1.4cqw] rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            O− below threshold — restock suggested
          </p>
        </div>
      )}

      <div
        className="flex items-center justify-between border-t pt-[2.4cqw]"
        style={{ borderColor: line }}
      >
        <span className="art-label" style={{ color: alpha(colors.ink, 0.4) }}>
          {project.sector}
        </span>
        <span className="art-label" style={{ color: alpha(colors.ink, 0.55) }}>
          View ↗
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Comet Bank — dashboard                                            */
/* ------------------------------------------------------------------ */

function BankArt({ project }: { project: Project }) {
  const { colors } = project;
  const line = alpha(colors.ink, 0.14);
  const faint = alpha(colors.ink, 0.45);

  return (
    <div
      className="absolute inset-[4cqw] overflow-hidden border"
      style={{ borderColor: line, backgroundColor: colors.bg }}
    >
      <div
        className="flex h-[9%] items-center justify-between border-b px-[2.4cqw]"
        style={{ borderColor: line }}
      >
        <span className="flex items-center gap-[1.4cqw]">
          <span
            className="grid size-[3.2cqw] place-items-center rounded-[0.4cqw] text-[1.8cqw] font-medium"
            style={{ backgroundColor: colors.accent, color: colors.bg }}
          >
            C
          </span>
          <span className="text-[1.9cqw] font-medium tracking-[-0.02em]">
            Comet Bank OS
          </span>
          <span className="art-label" style={{ color: faint }}>
            v3.0
          </span>
        </span>
        <span className="flex items-center gap-[2cqw]">
          <span className="flex items-center gap-[0.8cqw]">
            <span
              className="size-[1cqw] rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            <span className="art-label" style={{ color: faint }}>
              Live
            </span>
          </span>
          <span
            className="rounded-full border px-[1.8cqw] py-[0.7cqw] text-[1.3cqw]"
            style={{ borderColor: line, color: alpha(colors.ink, 0.65) }}
          >
            Branch · CHN-04
          </span>
        </span>
      </div>

      <div className="flex h-[91%]">
        <aside
          className="flex w-[20%] flex-col border-r px-[1.8cqw] py-[2.2cqw]"
          style={{ borderColor: line }}
        >
          <span className="art-label" style={{ color: faint }}>
            Workspace
          </span>
          <div className="mt-[1.2cqw] flex flex-col gap-[0.4cqw]">
            {["Overview", "Accounts", "Joint", "Transfers", "Loans"].map(
              (item, index) => (
                <span
                  key={item}
                  className="flex items-center gap-[1cqw] rounded-[0.3cqw] px-[0.8cqw] py-[0.6cqw] text-[1.45cqw]"
                  style={{
                    backgroundColor:
                      index === 0 ? alpha(colors.accent, 0.14) : undefined,
                    color:
                      index === 0 ? colors.ink : alpha(colors.ink, 0.55),
                  }}
                >
                  <span
                    className="size-[0.8cqw] rounded-[0.15cqw]"
                    style={{
                      backgroundColor:
                        index === 0 ? colors.accent : alpha(colors.ink, 0.25),
                    }}
                  />
                  {item}
                </span>
              ),
            )}
          </div>

          <div
            className="mt-auto border-t pt-[1.4cqw]"
            style={{ borderColor: line }}
          >
            <span className="art-label" style={{ color: faint }}>
              Security
            </span>
            <p className="mt-[0.6cqw] text-[1.35cqw] leading-[1.35]">
              Dual-PIN approvals
              <br />
              <span style={{ color: alpha(colors.ink, 0.5) }}>
                Audit log active
              </span>
            </p>
          </div>
        </aside>

        <div className="flex-1 overflow-hidden px-[2.8cqw] py-[2.2cqw]">
          <div className="flex items-start justify-between gap-[2cqw]">
            <div>
              <span className="art-label" style={{ color: faint }}>
                Monday, 12 January
              </span>
              <p className="mt-[0.6cqw] text-[2.8cqw] font-medium tracking-[-0.03em]">
                Good morning, Adhi.
              </p>
            </div>
            <span
              className="flex items-center gap-[0.8cqw] rounded-[0.4cqw] px-[1.8cqw] py-[1cqw] text-[1.35cqw] font-medium"
              style={{ backgroundColor: colors.accent, color: colors.bg }}
            >
              New transfer ↗
            </span>
          </div>

          <div className="mt-[1.8cqw] flex items-end justify-between gap-[2cqw]">
            <div>
              <span className="art-label" style={{ color: faint }}>
                Total balance
              </span>
              <p className="mt-[0.4cqw] text-[5.2cqw] font-medium leading-[0.95] tracking-[-0.05em]">
                ₹2,48,360
                <span
                  className="text-[2.2cqw]"
                  style={{ color: alpha(colors.ink, 0.45) }}
                >
                  .00
                </span>
              </p>
            </div>
            <div className="text-right">
              <span className="art-label" style={{ color: faint }}>
                This month
              </span>
              <p
                className="mt-[0.4cqw] text-[1.9cqw] font-medium"
                style={{ color: colors.accent }}
              >
                + ₹18,420
              </p>
            </div>
          </div>

          <div className="mt-[2cqw] grid grid-cols-3 gap-[1.6cqw]">
            {[
              ["Accounts", "04", 62],
              ["Awaiting approval", "02", 40],
              ["Fraud checks", "00", 12],
            ].map(([label, value, width], index) => (
              <div
                key={label}
                className="border p-[1.5cqw]"
                style={{ borderColor: line }}
              >
                <span className="art-label" style={{ color: faint }}>
                  {label}
                </span>
                <span className="mt-[0.5cqw] block text-[2.6cqw] font-medium leading-none tracking-[-0.03em]">
                  {value}
                </span>
                <span
                  className="mt-[1.2cqw] block h-[0.7cqw] w-full rounded-full"
                  style={{ backgroundColor: alpha(colors.ink, 0.1) }}
                >
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${width}%`,
                      backgroundColor:
                        index === 1 ? colors.accent : alpha(colors.ink, 0.4),
                    }}
                  />
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-[2cqw] border-t pt-[1.4cqw]"
            style={{ borderColor: line }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[1.6cqw] font-medium">Recent activity</span>
              <span className="art-label" style={{ color: faint }}>
                All accounts
              </span>
            </div>
            <div className="mt-[0.8cqw]">
              {[
                ["Salary — Acme Labs", "UPI · Today", "+ ₹62,000"],
                ["Joint transfer — Meera", "Needs 2nd PIN", "₹1,20,000"],
                ["Electricity — KSEB", "Auto-debit", "− ₹1,840"],
              ].map(([name, meta, amount], index) => (
                <div
                  key={name}
                  className="flex items-center justify-between border-b py-[0.85cqw]"
                  style={{ borderColor: line }}
                >
                  <span className="flex items-center gap-[0.9cqw]">
                    <span
                      className="grid size-[2cqw] place-items-center rounded-full text-[1cqw]"
                      style={{
                        backgroundColor:
                          index === 1
                            ? alpha(colors.accent, 0.18)
                            : alpha(colors.ink, 0.07),
                        color: index === 1 ? colors.accent : colors.ink,
                      }}
                    >
                      {index === 1 ? "!" : "↗"}
                    </span>
                    <span>
                      <span className="block text-[1.35cqw]">{name}</span>
                      <span
                        className="block text-[1.05cqw]"
                        style={{ color: alpha(colors.ink, 0.4) }}
                      >
                        {meta}
                      </span>
                    </span>
                  </span>
                  <span className="text-[1.35cqw]">{amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Loan Predictor — browser + model panel                            */
/* ------------------------------------------------------------------ */

function LoanArt({ project }: { project: Project }) {
  const { colors } = project;
  const line = alpha(colors.ink, 0.16);
  const faint = alpha(colors.ink, 0.5);

  return (
    <div
      className="absolute inset-[4cqw] overflow-hidden border"
      style={{ borderColor: line, backgroundColor: colors.bg }}
    >
      <div
        className="flex h-[8%] items-center gap-[1.4cqw] border-b px-[2.6cqw]"
        style={{ borderColor: line }}
      >
        <span className="flex gap-[0.8cqw]">
          {[0.7, 0.7, 0.7].map((size, index) => (
            <span
              key={index}
              className="rounded-full"
              style={{
                width: `${size}cqw`,
                height: `${size}cqw`,
                backgroundColor: alpha(colors.ink, 0.25),
              }}
            />
          ))}
        </span>
        <span
          className="ml-[1.4cqw] flex-1 rounded-full border px-[2cqw] py-[0.5cqw] text-[1.5cqw] tracking-[0.06em]"
          style={{ borderColor: line, color: faint }}
        >
          loan-predictor.local/apply
        </span>
        <span className="art-label" style={{ color: faint }}>
          Model v2
        </span>
      </div>

      <div className="flex h-[92%]">
        <div className="flex-1 overflow-hidden px-[3cqw] py-[2.4cqw]">
          <span className="art-label" style={{ color: faint }}>
            Application — #4192
          </span>

          <div className="mt-[1cqw] flex items-end justify-between gap-[2cqw]">
            <p className="text-[5.8cqw] font-medium leading-[0.9] tracking-[-0.05em]">
              Approved
              <span style={{ color: colors.accent }}>.</span>
            </p>
            <span
              className="mb-[0.6cqw] rounded-full px-[2cqw] py-[0.9cqw] text-[1.4cqw] font-medium"
              style={{ backgroundColor: colors.accent, color: colors.bg }}
            >
              87.4% confidence
            </span>
          </div>

          <div className="mt-[2.4cqw] grid grid-cols-2 gap-[1.4cqw]">
            {[
              ["Annual income", "₹8,40,000"],
              ["Credit score", "748"],
              ["Term", "36 months"],
              ["Existing EMIs", "₹4,200 / mo"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border-b pb-[0.8cqw]"
                style={{ borderColor: line }}
              >
                <span className="art-label" style={{ color: faint }}>
                  {label}
                </span>
                <span className="mt-[0.2cqw] block text-[1.7cqw] font-medium">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-[2.2cqw]">
            <div className="flex items-center justify-between">
              <span className="art-label" style={{ color: faint }}>
                What moved the result
              </span>
              <span className="art-label" style={{ color: faint }}>
                Weight
              </span>
            </div>
            <div className="mt-[1cqw] space-y-[1cqw]">
              {[
                ["Income", 78],
                ["Credit history", 64],
                ["Debt-to-income", 41],
              ].map(([label, width], index) => (
                <div key={label} className="flex items-center gap-[1.4cqw]">
                  <span className="w-[12cqw] text-[1.3cqw]">{label}</span>
                  <span
                    className="h-[0.8cqw] flex-1 rounded-full"
                    style={{ backgroundColor: alpha(colors.ink, 0.1) }}
                  >
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${width}%`,
                        backgroundColor:
                          index === 0
                            ? colors.accent
                            : alpha(colors.ink, 0.35),
                      }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-[2cqw] flex items-center justify-between border-t pt-[1.2cqw]"
            style={{ borderColor: line }}
          >
            <span className="art-label" style={{ color: faint }}>
              Baseline · LogReg 0.86
            </span>
            <span className="art-label" style={{ color: faint }}>
              Random forest 0.91
            </span>
          </div>
        </div>

        <div
          className="flex w-[34%] flex-col border-l px-[2.4cqw] py-[2.4cqw]"
          style={{
            borderColor: line,
            backgroundColor: alpha(colors.ink, 0.035),
          }}
        >
          <span className="art-label" style={{ color: faint }}>
            Model
          </span>
          <p className="mt-[0.4cqw] text-[1.8cqw] font-medium">
            Random Forest
          </p>
          <p
            className="mt-[0.2cqw] text-[1.2cqw]"
            style={{ color: alpha(colors.ink, 0.55) }}
          >
            200 trees · 18 features
          </p>

          <div
            className="relative mx-auto mt-[2.4cqw] grid size-[15cqw] place-items-center rounded-full"
            style={{
              background: `conic-gradient(${colors.accent} 0 87.4%, ${alpha(colors.ink, 0.12)} 87.4% 100%)`,
            }}
          >
            <span
              className="grid size-[11.4cqw] place-items-center rounded-full text-center"
              style={{ backgroundColor: colors.bg }}
            >
              <span className="text-[2.6cqw] font-medium leading-none tracking-[-0.03em]">
                87.4%
              </span>
              <span
                className="art-label mt-[0.4cqw]"
                style={{ color: faint }}
              >
                approval
              </span>
            </span>
          </div>

          <div
            className="mt-auto rounded-[0.5cqw] border p-[1.6cqw]"
            style={{ borderColor: line, backgroundColor: colors.bg }}
          >
            <span className="art-label" style={{ color: colors.accent }}>
              Recommended
            </span>
            <p className="mt-[0.4cqw] text-[1.55cqw] font-medium leading-[1.2]">
              Personal loan
              <br />
              10.4% · 36 months
            </p>
            <span
              className="mt-[1.2cqw] inline-flex items-center gap-[0.6cqw] rounded-full px-[1.6cqw] py-[0.9cqw] text-[1.2cqw]"
              style={{ backgroundColor: colors.ink, color: colors.bg }}
            >
              Why this? ↗
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Blood Bank — inventory                                            */
/* ------------------------------------------------------------------ */

function BloodArt({ project }: { project: Project }) {
  const { colors } = project;
  const line = alpha(colors.ink, 0.16);
  const faint = alpha(colors.ink, 0.5);

  const groups: [string, string, number, boolean][] = [
    ["O+", "24", 72, false],
    ["O−", "06", 20, true],
    ["A+", "31", 88, false],
    ["A−", "09", 30, false],
    ["B+", "18", 54, false],
    ["B−", "04", 14, true],
    ["AB+", "11", 36, false],
    ["AB−", "02", 8, true],
  ];

  return (
    <div
      className="absolute inset-[4cqw] overflow-hidden border"
      style={{ borderColor: line, backgroundColor: colors.bg }}
    >
      <div
        className="flex h-[8%] items-center justify-between border-b px-[2.8cqw]"
        style={{ borderColor: line }}
      >
        <span className="flex items-center gap-[1.2cqw]">
          <span
            className="grid size-[2.8cqw] place-items-center rounded-full text-[1.4cqw] font-medium"
            style={{ backgroundColor: colors.accent, color: colors.bg }}
          >
            B
          </span>
          <span className="text-[1.8cqw] font-medium">Blood Bank</span>
          <span className="art-label" style={{ color: faint }}>
            Inventory
          </span>
        </span>
        <span className="flex items-center gap-[2cqw]">
          <span className="art-label" style={{ color: faint }}>
            Wed 12 · 09:41
          </span>
          <span className="flex items-center gap-[0.7cqw]">
            <span
              className="size-[0.9cqw] rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            <span className="art-label" style={{ color: faint }}>
              Live
            </span>
          </span>
        </span>
      </div>

      <div className="flex h-[92%]">
        <div className="flex-1 overflow-hidden px-[3cqw] py-[2.4cqw]">
          <div className="flex items-end justify-between">
            <div>
              <span className="art-label" style={{ color: faint }}>
                Units available
              </span>
              <p className="mt-[0.4cqw] text-[4.6cqw] font-medium leading-[0.9] tracking-[-0.05em]">
                54
                <span
                  className="text-[1.6cqw]"
                  style={{ color: alpha(colors.ink, 0.45) }}
                >
                  {" "}
                  across 8 groups
                </span>
              </p>
            </div>
            <span
              className="mb-[0.4cqw] rounded-full border px-[1.8cqw] py-[0.8cqw] text-[1.2cqw]"
              style={{ borderColor: line, color: alpha(colors.ink, 0.65) }}
            >
              06 expiring this week
            </span>
          </div>

          <div className="mt-[2.2cqw] grid grid-cols-4 gap-[1.4cqw]">
            {groups.map(([group, units, width, low]) => (
              <div
                key={group}
                className="border p-[1.4cqw]"
                style={{
                  borderColor: low ? colors.accent : line,
                  backgroundColor: low
                    ? alpha(colors.accent, 0.1)
                    : undefined,
                }}
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-[2.4cqw] font-medium leading-none tracking-[-0.02em]">
                    {group}
                  </span>
                  <span
                    className="text-[1.5cqw]"
                    style={{
                      color: low ? colors.accent : alpha(colors.ink, 0.6),
                    }}
                  >
                    {units}
                  </span>
                </div>
                <span
                  className="mt-[1.2cqw] block h-[0.6cqw] w-full rounded-full"
                  style={{ backgroundColor: alpha(colors.ink, 0.1) }}
                >
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${width}%`,
                      backgroundColor: low
                        ? colors.accent
                        : alpha(colors.ink, 0.4),
                    }}
                  />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-[2.2cqw] flex items-end gap-[0.8cqw]">
            {[38, 52, 44, 66, 58, 74, 62, 48, 80, 56, 70, 42].map(
              (height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-t-[0.2cqw]"
                  style={{
                    height: `${height * 0.16}cqw`,
                    backgroundColor:
                      index === 8
                        ? colors.accent
                        : alpha(colors.ink, 0.14),
                  }}
                />
              ),
            )}
          </div>
          <div className="mt-[1cqw] flex items-center justify-between">
            <span className="art-label" style={{ color: faint }}>
              Donations — last 12 days
            </span>
            <span className="art-label" style={{ color: faint }}>
              14 today
            </span>
          </div>
        </div>

        <div
          className="flex w-[33%] flex-col border-l px-[2.4cqw] py-[2.4cqw]"
          style={{
            borderColor: line,
            backgroundColor: alpha(colors.ink, 0.03),
          }}
        >
          <div className="flex items-center justify-between">
            <span className="art-label" style={{ color: faint }}>
              Open requests
            </span>
            <span
              className="rounded-full px-[1.2cqw] py-[0.4cqw] text-[1.1cqw]"
              style={{ backgroundColor: colors.accent, color: colors.bg }}
            >
              03
            </span>
          </div>

          <div className="mt-[1.2cqw] flex flex-col">
            {[
              ["Kottayam Medical", "O− · 2 units", "Urgent", true],
              ["CEC Health Centre", "B+ · 1 unit", "Reserved", false],
              ["Pathanamthitta GH", "A+ · 3 units", "Open", false],
            ].map(([hospital, need, status, urgent]) => (
              <div
                key={hospital as string}
                className="border-b py-[1.1cqw]"
                style={{ borderColor: line }}
              >
                <div className="flex items-center justify-between gap-[1cqw]">
                  <span className="text-[1.3cqw] font-medium">
                    {hospital as string}
                  </span>
                  <span
                    className="text-[1cqw]"
                    style={{
                      color: urgent ? colors.accent : alpha(colors.ink, 0.5),
                    }}
                  >
                    {status as string}
                  </span>
                </div>
                <span
                  className="mt-[0.2cqw] block text-[1.15cqw]"
                  style={{ color: alpha(colors.ink, 0.5) }}
                >
                  {need as string}
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-auto rounded-[0.5cqw] border p-[1.4cqw]"
            style={{ borderColor: alpha(colors.accent, 0.5) }}
          >
            <span className="art-label" style={{ color: colors.accent }}>
              Restock
            </span>
            <p className="mt-[0.3cqw] text-[1.35cqw] leading-[1.35]">
              O− and B− below threshold.
              <br />
              <span style={{ color: alpha(colors.ink, 0.55) }}>
                Donor drive suggested.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
