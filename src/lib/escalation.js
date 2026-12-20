// ═══════════════════════════════════════════════════════════
//  SMART ESCALATION ENGINE
//  Automatically sends WhatsApp reminders when things are late
// ═══════════════════════════════════════════════════════════

const ESCALATION_RULES = {
  attendance: {
    check: (data) => !data.attendanceLogged,
    hour: 10, // after 10 AM
    message: (site) => `⏰ *Reminder*\n\nAttendance not yet sent for ${site}.\nPlease log attendance now.`,
    label: 'Attendance missing',
  },
  material_request: {
    check: (data) => data.pendingRequests > 0 && data.requestAgeHours >= 4,
    message: (site, count) => `🧱 *Material Request Pending*\n\n${count} material request(s) pending for ${site} for over 4 hours.\nPlease review and approve.`,
    label: 'Material request pending',
  },
  daily_report: {
    check: (data) => !data.reportLogged && new Date().getHours() >= 18,
    hour: 18, // after 6 PM
    message: (site) => `📷 *Daily Report Reminder*\n\nDaily report for ${site} not yet submitted.\nPlease send today's progress report.`,
    label: 'Daily report missing',
  },
  bills: {
    check: (data) => data.pendingBills >= 3,
    message: (site, count) => `🧾 *Bills Awaiting Approval*\n\n${count} labour bills waiting for approval for ${site}.\nPlease review and approve to pay workers on time.`,
    label: 'Bills waiting for approval',
  },
}

export function useEscalationEngine(orgId, siteName) {
  const [escalations, setEscalations] = useState([])
  const [enabled, setEnabled] = useState(true)
  const [lastRun, setLastRun] = useState(null)

  const checkAll = async () => {
    if (!enabled || !orgId) return

    const now = new Date()
    const today = now.toISOString().split('T')[0]
    const currentHour = now.getHours()

    const newEscalations = []

    // Check attendance (after 10 AM)
    if (currentHour >= 10) {
      try {
        const attendance = await getAttendance('site-1', today, today)
        const hasAttendance = attendance && attendance.length > 0
        if (!hasAttendance) {
          newEscalations.push({
            id: `att-${today}`,
            type: 'attendance',
            title: ESCALATION_RULES.attendance.label,
            message: ESCALATION_RULES.attendance.message(siteName || 'the site'),
            time: now,
            sent: false,
          })
        }
      } catch (e) {
        // Demo mode - add mock escalation
        newEscalations.push({
          id: `att-${today}`,
          type: 'attendance',
          title: 'Attendance not yet logged',
          message: `⏰ Reminder: Attendance for ${siteName || 'the site'} not yet sent. Please log now.`,
          time: now,
          sent: false,
        })
      }
    }

    // Check daily report (after 6 PM)
    if (currentHour >= 18) {
      newEscalations.push({
        id: `rpt-${today}`,
        type: 'daily_report',
        title: 'Daily report not submitted',
        message: `📷 Daily report for ${siteName || 'the site'} is pending. Please submit before 7 PM.`,
        time: now,
        sent: false,
      })
    }

    // Check pending bills
    try {
      const bills = await getLabourBills('site-1')
      const pendingBills = bills?.filter(b => b.status === 'pending').length || 0
      if (pendingBills >= 3) {
        newEscalations.push({
          id: `bills-${today}`,
          type: 'bills',
          title: `${pendingBills} bills awaiting approval`,
          message: `🧾 ${pendingBills} labour bills are pending approval for ${siteName || 'the site'}. Please review.`,
          time: now,
          sent: false,
        })
      }
    } catch (e) {
      // Demo mode
      newEscalations.push({
        id: `bills-${today}`,
        type: 'bills',
        title: '3 bills awaiting approval',
        message: '🧾 3 labour bills pending approval. Please review and approve.',
        time: now,
        sent: false,
      })
    }

    setEscalations(newEscalations)
    setLastRun(now)
    return newEscalations
  }

  const sendEscalation = async (escalation) => {
    try {
      await sendApprovalWA('+919876543210', escalation.title, escalation.message)
      setEscalations(es => es.map(e => e.id === escalation.id ? { ...e, sent: true } : e))
      return true
    } catch (e) {
      console.error('Escalation send failed:', e)
      return false
    }
  }

  const sendAll = async () => {
    const unsent = escalations.filter(e => !e.sent)
    for (const esc of unsent) {
      await sendEscalation(esc)
    }
    return unsent.length
  }

  return { escalations, checkAll, sendEscalation, sendAll, enabled, setEnabled, lastRun }
}
