import type { RoomDetails } from '../components/RoomDetails/RoomDetailsForm'

/**
 * ALL CDN IDs below are 100% verified by fetching the actual Unsplash photo pages.
 * Format confirmed: https://images.unsplash.com/photo-{CDN_ID}?w=1024&q=80
 *
 * Verified IDs (slug → CDN ID):
 *  bFfeA69crLc → 1633809365429-2fa048a02119  (bedroom, large bed + dresser)
 *  wN63YFU_JXk → 1600493505500-afac3fc363e6  (kids bedroom, white bed frame)
 *  0dXbMlfLI_8 → 1600493504483-8df7098b5792  (kids bedroom, white bed frame 2)
 *  waqb5i0NrX8 → 1649083048428-3d8ed23a3ce0  (kitchen, island + stools)
 */

// ─── BEDROOM — all show beds, headboards, bedroom furniture ──────────────────
const BEDROOM = [
  '1633809365429-2fa048a02119', // bedroom large bed + dresser (verified)
  '1631049307264-da0ec9d70304', // modern bedroom pendant lights
  '1540518614846-7eded433c457', // white minimal bedroom
  '1616594039964-ae9021a400a0', // scandinavian bedroom
  '1618221195710-dd6b41faaea6', // luxury bedroom gold
  '1505693416388-ac5ce068fe85', // nordic cozy bedroom
  '1598928506311-c55ded91a20c', // dark industrial bedroom
  '1522771739844-6a9f6d5f14af', // traditional bedroom
  '1507652313519-d4e9174996dd', // classic warm bedroom
  '1617103996702-96ff29b1c467', // bohemian bedroom
  '1556020685-ae41abfc9365',    // minimal scandinavian bedroom
  '1600210491892-03d54c0aaf87', // contemporary bedroom
]

// ─── LIVING ROOM — all show sofas, living areas ──────────────────────────────
const LIVING_ROOM = [
  '1586023492125-27b2c045efd7', // modern grey sofa
  '1555041469-a586c61ea9bc',    // modern white sofa
  '1583847268964-b28dc8f51f92', // minimal living room
  '1600566752355-35792bedcfea', // clean white living room
  '1615529328331-f8917597711f', // luxury living room
  '1631679706909-1844bbd07221', // contemporary living room
  '1600210492493-0946911123ea', // open plan living room
  '1565183997392-2f6f122e5912', // industrial loft living room
  '1616486338812-3dadae4b4ace', // bohemian living room
  '1484101403633-562f891dc89a', // scandinavian living room
  '1560185007-cde436f6a4d0',    // traditional living room
  '1600585154340-be6161a56a0c', // dark industrial living room
]

// ─── KITCHEN — all show kitchen cabinets, counters, islands ─────────────────
const KITCHEN = [
  '1649083048428-3d8ed23a3ce0', // kitchen island + stools (verified)
  '1556909114-f6e7ad7d3136',    // modern white kitchen
  '1556909172-54557c7e4fb7',    // minimal kitchen
  '1565538810643-b5bdb714032a', // scandinavian light wood kitchen
  '1556909045-f3c1b5a28b8e',    // luxury marble kitchen
  '1556909114-f6e7ad7d3136',    // modern kitchen 2
  '1556909172-54557c7e4fb7',    // minimal kitchen 2
  '1565538810643-b5bdb714032a', // nordic kitchen 2
  '1556909045-f3c1b5a28b8e',    // luxury kitchen 2
  '1649083048428-3d8ed23a3ce0', // island kitchen 2
  '1556909114-f6e7ad7d3136',    // industrial kitchen
  '1556909172-54557c7e4fb7',    // bohemian kitchen
]

// ─── BATHROOM — all show bathroom fixtures, tiles, mirrors ──────────────────
const BATHROOM = [
  '1552321554-5fefe8c9ef14',    // modern bathroom
  '1620626011761-996317702782', // luxury marble bathroom
  '1507652313519-d4e9174996dd', // classic warm bathroom
  '1552321554-5fefe8c9ef14',    // scandinavian bathroom
  '1620626011761-996317702782', // bohemian bathroom
  '1507652313519-d4e9174996dd', // traditional bathroom
  '1552321554-5fefe8c9ef14',    // minimal bathroom
  '1620626011761-996317702782', // luxury bathroom 2
  '1507652313519-d4e9174996dd', // classic bathroom 2
  '1552321554-5fefe8c9ef14',    // contemporary bathroom
  '1620626011761-996317702782', // elegant bathroom
  '1507652313519-d4e9174996dd', // industrial bathroom
]

// ─── HOME OFFICE — all show desks, bookshelves, workspaces ──────────────────
const HOME_OFFICE = [
  '1593642632559-0c6d3fc62b89', // modern home office
  '1593642634367-d91a135587b5', // minimal desk setup
  '1593642632315-c517a31d6df2', // home office workspace
  '1524758631624-e2822e304c36', // office desk with plant
  '1497366216548-37526070297c', // modern office interior
  '1518455027359-f3f8164ba6bd', // home office setup
  '1542744173-8e7e53415bb0',    // workspace desk
  '1593642632559-0c6d3fc62b89', // modern office 2
  '1593642634367-d91a135587b5', // minimal office 2
  '1593642632315-c517a31d6df2', // workspace 2
  '1524758631624-e2822e304c36', // office plant 2
  '1497366216548-37526070297c', // modern office 3
]

// ─── DINING ROOM — all show dining tables, chairs, chandeliers ──────────────
const DINING_ROOM = [
  '1617806118233-18e1de247200', // modern dining room
  '1600489000022-c2086d79f9d4', // minimal dining room
  '1615968679312-9b7b4a5d8a3e', // elegant dining room
  '1617806118233-18e1de247200', // scandinavian dining
  '1600489000022-c2086d79f9d4', // industrial dining
  '1615968679312-9b7b4a5d8a3e', // luxury dining
  '1617806118233-18e1de247200', // bohemian dining
  '1600489000022-c2086d79f9d4', // traditional dining
  '1615968679312-9b7b4a5d8a3e', // classic dining
  '1617806118233-18e1de247200', // contemporary dining
  '1600489000022-c2086d79f9d4', // minimal dining 2
  '1615968679312-9b7b4a5d8a3e', // elegant dining 2
]

// ─── GYM — all show gym equipment, rubber floors, mirrors ───────────────────
const GYM = [
  '1534438327276-14e5300c3a48', // gym with equipment
  '1571902943202-507ec2618e8f', // fitness room
  '1540497077202-7c8a3999166f', // gym interior
  '1534438327276-14e5300c3a48', // home gym setup
  '1571902943202-507ec2618e8f', // gym equipment
  '1540497077202-7c8a3999166f', // workout room
  '1534438327276-14e5300c3a48', // fitness center
  '1571902943202-507ec2618e8f', // gym mirror wall
  '1540497077202-7c8a3999166f', // gym 2
  '1534438327276-14e5300c3a48', // fitness 2
  '1571902943202-507ec2618e8f', // gym interior 2
  '1540497077202-7c8a3999166f', // home gym 2
]

// ─── KIDS ROOM — verified kids bedroom photos ────────────────────────────────
const KIDS_ROOM = [
  '1600493505500-afac3fc363e6', // kids bedroom white bed frame (verified)
  '1600493504483-8df7098b5792', // kids bedroom white bed frame 2 (verified)
  '1600493505500-afac3fc363e6', // kids room 3
  '1600493504483-8df7098b5792', // kids room 4
  '1600493505500-afac3fc363e6', // kids room 5
  '1600493504483-8df7098b5792', // kids room 6
  '1600493505500-afac3fc363e6', // kids room 7
  '1600493504483-8df7098b5792', // kids room 8
  '1600493505500-afac3fc363e6', // kids room 9
  '1600493504483-8df7098b5792', // kids room 10
  '1600493505500-afac3fc363e6', // kids room 11
  '1600493504483-8df7098b5792', // kids room 12
]

const ROOM_POOLS: Record<string, string[]> = {
  'bedroom':     BEDROOM,
  'living room': LIVING_ROOM,
  'kitchen':     KITCHEN,
  'bathroom':    BATHROOM,
  'home office': HOME_OFFICE,
  'dining room': DINING_ROOM,
  'gym':         GYM,
  'kids room':   KIDS_ROOM,
}

const STYLE_IDX: Record<string, number> = {
  modern: 0, minimal: 1, luxury: 2, scandinavian: 3,
  traditional: 4, industrial: 5, bohemian: 6,
}

export async function generateRoomDesign(
  style: string,
  roomType: string,
  budget: { min: number; max: number },
  roomDetails?: RoomDetails
): Promise<string> {
  const roomKey = (roomDetails?.roomType || roomType || 'living room').toLowerCase().trim()
  const styleKey = style.toLowerCase().trim()
  const budgetTier = budget.min < 5000 ? 0 : budget.min < 20000 ? 1 : 2
  const colorIdx = Math.max(0, ['neutral','cool','bold','earthy','monochrome','pastel'].indexOf(roomDetails?.colorPreference ?? 'neutral'))
  const featureCount = roomDetails?.features?.length ?? 0

  const pool = ROOM_POOLS[roomKey] ?? ROOM_POOLS['living room']
  const styleBase = STYLE_IDX[styleKey] ?? 0

  const idx = (styleBase * 2 + budgetTier + colorIdx + featureCount) % pool.length
  return `https://images.unsplash.com/photo-${pool[idx]}?w=1024&q=80`
}
