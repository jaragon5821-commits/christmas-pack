---
navigation:
  parent: systems/index.md
  title: Running a Shop
  icon: minecraft:emerald
  position: 9
---

# Running a Shop

Open your own shop or restaurant, and villagers come in to buy. Look up the blocks in JEI.

## Setting up

1. Place a **Shop Ledger** in your room, right-click it and press **Mark area**. Mark two corners with the Shop Marker, then confirm on the Ledger.
2. Add what your kind of shop needs. The Ledger shows **Ready to open** or a list of what's still missing:
   * **Every shop:** an **Open/Closed Sign** inside the area.
   * **General store:** a **Counter with Register** (the till) and a **Display Shelf**.
   * **Restaurant:** a **Menu Board** with at least one dish, a **Ticket Rail**, a **Ticket Spike**, something to cook on (a furnace, smoker, campfire or stove), and a till or a table with chairs.
   * Leave a free spot in front of every till for customers to stand.
3. Stock your shelves or menu, set prices in emeralds, and flip the sign to **OPEN**.

Customers only come while you're nearby (within 64 blocks of the Ledger). Serve them before they give up, and your shop's **Recognition** grows, which brings more customers.

## Hiring staff

Too busy to stand at the till? Hire help.

1. Open the **Ledger** and press **Staff**.
2. Post a job: **Clerk**, **Stocker** or **Cook**. The Help Wanted notice lasts 3 days.
3. Villagers without a job come in to apply. Hover over one to see what they're like, then press **Hire** or **No**.

| Job | What they do | Pay a day |
|---|---|---|
| **Clerk** | Sells at the counter for you, and keeps selling a little while you're offline. | 3 emeralds |
| **Stocker** | Refills your shelves from chests and barrels inside the shop. | 2 emeralds |
| **Cook** | Cooks with the shop's furnace, smoker or campfire, fills the tickets and serves the diners. | 4 emeralds |

* **Pay day** is every morning. Wages come out of the till (or a Ticket Spike's cash box), so keep some emeralds there. You only pay for days you were online.
* **Unpaid** staff get unhappy, and after 3 days without pay they quit.
* A bigger shop can hold more staff: one per shop level, up to 5.
* Press **Fire** to let someone go. You can't hire the same villager again for 3 days.
* Only the shop's owner can hire.

Wages stay in town: villagers spend them back in the shops. Spending emeralds in town also makes your shop better known.

## Co-owners

Run the shop with a friend. Stand inside the shop and type:

* `/shopfront coowner add <player>`
* `/shopfront coowner remove <name>`
* `/shopfront coowner list`

A shop can have up to 4 co-owners. They can do everything you can, except take the shop down or change the co-owners. Payments and reputation still go to you.

## Why is nobody coming?

Stand in your shop and type `/shopfront why`. It tells you what is missing or putting customers off.

## Builder's Supply

Switch the Ledger's shop type to **Builder's Supply** to sell building blocks. Customers pick from your shelves and check out at the till. As the shop grows it can stock rarer blocks, and your town's builders shop there too.

<ItemImage id="shopfront:supply_crate" scale="2" />

* Place a <ItemLink id="shopfront:supply_crate" /> inside, then right-click it to order materials. Orders can be made in house, and are ready to collect at a <ItemLink id="shopfront:pickup_crate" /> within about a day.
* **Workshops make the goods:** the <ItemLink id="shopfront:kiln" />, <ItemLink id="shopfront:masons_bench" />, <ItemLink id="shopfront:parts_bench" /> and <ItemLink id="shopfront:joiners_workshop" /> (furniture). An order waits if its workshop is missing, and says so.
* **Line Belts:** run <ItemLink id="shopfront:line_belt" /> from a Supply Crate to a workshop and that workshop works 25% faster. A belt line that is too long doesn't count.

## Trinket Shop

Show odd and rare things in a <ItemLink id="shopfront:curio_cabinet" />. A wide, changing mix sells best. Sometimes a collector asks about one kind of thing and pays double for it.

## A ready-made shop: Shop Deeds

<ItemImage id="chopblueprints:shop_deed" scale="2" />

A **Shop Deed** is a shop that is already built and paid for. The **Shop Broker**, a rare merchant, sells them: a builder's supply, a general store, a restaurant or a trinket shop, each in two styles. He also sells a few helpers for shop owners. He only visits along with the other merchants (see **Merchants & Town Days**), and you can buy one deed per visit.

1. Use the <ItemLink id="chopblueprints:shop_deed" /> on open ground. A see-through preview shows where it will stand.
2. Move it with the arrow keys, raise or lower it with Page Up and Page Down, and turn it with **R**.
3. Press **Enter** to place it, or **Backspace** to cancel.
4. Place your own **Shop Ledger** inside. You are the owner, and the shop's floor is marked for you.

Nothing is broken to make room. Whatever is in the way is skipped.
