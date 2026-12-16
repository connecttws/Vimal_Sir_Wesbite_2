import React from "react";
import type { EngagementFormatRow } from "@/types/site";

interface EngagementFormatsTableProps {
  heading: string;
  subtitle: string;
  rows: EngagementFormatRow[];
}

export default function EngagementFormatsTable({
  heading,
  subtitle,
  rows,
}: EngagementFormatsTableProps) {
  return (
    <div className="bg-white py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-3">
            {heading}
          </h2>
          <p className="text-base text-slateMuted leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b border-hairline text-ink font-semibold">
                <th className="py-4 pr-6">Format</th>
                <th className="py-4 pr-6">Signature Topic</th>
                <th className="py-4 pr-6">Duration</th>
                <th className="py-4">Audience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline text-slateMuted">
              {rows.map((row) => (
                <tr key={row.format}>
                  <td className="py-5 pr-6 font-medium text-ink">
                    {row.format}
                  </td>
                  <td className="py-5 pr-6">{row.topic}</td>
                  <td className="py-5 pr-6">{row.duration}</td>
                  <td className="py-5">{row.audience}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
