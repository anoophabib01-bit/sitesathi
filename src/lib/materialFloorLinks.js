// ═══════════════════════════════════════════════════════════
//  MATERIAL-FLOOR LINKING
//  Creates permanent connections between materials and floors
//  with shortage warnings and allocation tracking
// ═══════════════════════════════════════════════════════════

export function useMaterialFloorLinks() {
  const [links, setLinks] = useState([
    {
      id: 1,
      material: 'OPC 53 Cement',
      materialId: 'mat-1',
      floor: '5th Floor',
      floorId: 'floor-5th',
      site: 'Tower B',
      allocated: 200,
      reserved: 50,
      consumed: 120,
      purpose: 'Slab pouring',
      status: 'active', // active, completed, shortage
      createdAt: '2025-12-01',
    },
    {
      id: 2,
      material: 'OPC 53 Cement',
      materialId: 'mat-1',
      floor: '4th Floor',
      floorId: 'floor-4th',
      site: 'Tower B',
      allocated: 50,
      reserved: 30,
      consumed: 35,
      purpose: 'Column work',
      status: 'shortage',
      createdAt: '2025-12-01',
    },
    {
      id: 3,
      material: 'TMT 12mm Steel',
      materialId: 'mat-2',
      floor: '5th Floor',
      floorId: 'floor-5th',
      site: 'Tower B',
      allocated: 8.5,
      reserved: 3,
      consumed: 5,
      purpose: 'Slab reinforcement',
      status: 'active',
      createdAt: '2025-12-02',
    },
    {
      id: 4,
      material: 'River Sand',
      materialId: 'mat-3',
      floor: 'Foundation',
      floorId: 'floor-foundation',
      site: 'Tower A',
      allocated: 35,
      reserved: 0,
      consumed: 27,
      purpose: 'Foundation work',
      status: 'active',
      createdAt: '2025-12-03',
    },
  ])

  // Get remaining stock for a link
  const getRemaining = (link) => {
    return Math.max(0, link.allocated - link.consumed)
  }

  // Get utilization percentage
  const getUtilization = (link) => {
    if (link.allocated === 0) return 0
    return Math.round((link.consumed / link.allocated) * 100)
  }

  // Get status with warning
  const getStatusInfo = (link) => {
    const remaining = getRemaining(link)
    const utilization = getUtilization(link)

    if (link.status === 'shortage') {
      return {
        label: '⚠️ Shortage',
        color: 'bg-red-100 text-red-700',
        urgent: true,
        message: `${remaining} units left but ${link.reserved} reserved — risk of shortage`,
      }
    }

    if (remaining < link.reserved && link.reserved > 0) {
      return {
        label: '⚠️ At Risk',
        color: 'bg-yellow-100 text-yellow-700',
        urgent: true,
        message: `Only ${remaining} left, ${link.reserved} reserved`,
      }
    }

    if (utilization > 80) {
      return {
        label: '🟡 Nearly Done',
        color: 'bg-orange-100 text-orange-700',
        urgent: false,
        message: `${utilization}% used`,
      }
    }

    return {
      label: '🟢 On Track',
      color: 'bg-green-100 text-green-700',
      urgent: false,
      message: `${remaining} remaining`,
    }
  }

  // Get links by material
  const getByMaterial = (materialName) => {
    return links.filter(l => l.material === materialName)
  }

  // Get links by floor
  const getByFloor = (floorName) => {
    return links.filter(l => l.floor === floorName)
  }

  // Get floor summary (what materials are on which floor)
  const getFloorSummary = () => {
    const floors = {}
    links.forEach(link => {
      const key = `${link.floor}-${link.site}`
      if (!floors[key]) {
        floors[key] = {
          floor: link.floor,
          site: link.site,
          materials: [],
          totalAllocated: 0,
          totalConsumed: 0,
        }
      }
      floors[key].materials.push({
        name: link.material,
        allocated: link.allocated,
        consumed: link.consumed,
        remaining: getRemaining(link),
        purpose: link.purpose,
        status: getStatusInfo(link),
      })
      floors[key].totalAllocated += link.allocated
      floors[key].totalConsumed += link.consumed
    })
    return Object.values(floors)
  }

  // Create new link
  const createLink = async (linkData) => {
    const newLink = {
      id: Date.now(),
      ...linkData,
      consumed: 0,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    }
    setLinks(l => [...l, newLink])
    return newLink
  }

  // Update consumption
  const updateConsumption = (linkId, amount) => {
    setLinks(l => l.map(link => {
      if (link.id !== linkId) return link
      const newConsumed = link.consumed + amount
      const remaining = link.allocated - newConsumed
      const hasShortage = remaining < link.reserved
      return {
        ...link,
        consumed: newConsumed,
        status: hasShortage ? 'shortage' : 'active',
      }
    }))
  }

  return {
    links,
    getRemaining,
    getUtilization,
    getStatusInfo,
    getByMaterial,
    getByFloor,
    getFloorSummary,
    createLink,
    updateConsumption,
  }
}
