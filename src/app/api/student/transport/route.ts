import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getStudentsByBoard } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  const activeBoard =
    session?.board ||
    (req.cookies.get("school_erp_board")?.value === "state" ? "state" : "cbse");
  const boardStudents = getStudentsByBoard(activeBoard);

  // Match student within their active board only
  const student = boardStudents.find((s) => s.humanId === session?.humanId) || boardStudents[0];

  if (!student.transport || !student.transport.opted) {
    return NextResponse.json({
      success: true,
      opted: false,
      message: "Student has not opted for school bus transport.",
    });
  }

  // Simulated live telemetry reading from vehicle GPS tracker (AIS-140 device)
  const telemetry = {
    ...student.transport,
    speedKmh: Math.floor(32 + Math.random() * 8),
    latitude: (student.transport.latitude || 13.0924) + (Math.random() - 0.5) * 0.001,
    longitude: (student.transport.longitude || 77.5976) + (Math.random() - 0.5) * 0.001,
    lastPingTimestamp: new Date().toISOString(),
    compliance: {
      standard: "AIS-140",
      speedGovernorStatus: "ACTIVE_LIMIT_40KMH",
      panicButtonStatus: "NORMAL",
      cctvStatus: "RECORDING",
    },
  };

  return NextResponse.json({
    success: true,
    opted: true,
    telemetry,
  });
}
