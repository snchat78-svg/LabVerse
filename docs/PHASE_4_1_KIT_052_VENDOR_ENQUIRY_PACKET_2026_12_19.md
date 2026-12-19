# Phase 4.1 — KIT-052 supplier technical enquiry packet

**Prepared:** 19 December 2026  
**State:** READY TO SEND; NOT SENT; NO ORDER OR SAMPLE REQUEST HAS BEEN PLACED.

## Purpose and scope

Obtain verifiable technical evidence for the existing candidate `NCERT-PHY-KIT-052 — Pinch clip`, against the pinch-cock function used by `RBSE-XI-PHY-EXP-16`. This packet is an enquiry preparation record only. It does not establish that a supplier is NCERT-approved, that any listed clip is item 52, that the item fits the actual resonance-tube hose, or that it is safe/approved for physical use.

The official NCERT DEK 2023 How to Get Kits specification identifies item 52 on printed page 70, quantity 01, with an “As per sample” specification. The available extraction does not provide standalone dimensions, metal grade, jaw profile, spring force, tubing OD or wall-thickness range. The selected PDF screenshot endpoint was inaccessible during review; the source photograph has not been directly pixel-inspected.

## Current enquiry routes

| Route | Publicly listed route | What is known | What is not established |
|---|---|---|---|
| NCERT DEK | `dek2022@ncert.nic.in`; School Kits phone `011-26966257` | Official DEK page lists the email for queries; the NCERT School Kits directory lists the phone. | Whether the old item-52 sample is still available, current supplier/contract status, or any physical sample dimensions. |
| ScienceLab / Jain Scientific Equipments Pvt Ltd | `sales@scilabexport.com`; `+91-7082934803`; [contact page](https://mail.scilabexport.com/contact) | Product `SLE/CH/67` is described as a quick open/shut clip for flexible rubber/silicone tubing. Material/finish and size are quotation/enquiry matters. | OEM/sample identity with NCERT item 52, complete dimensions, tubing fit and progressive-flow capability. |
| JaincoLab / Jain Scientific Suppliers | `+91-85699-09696`; [tender/enquiry page](https://jaincolab.com/lab_tender) | `JL-GLE-10916` is listed as a spring Mohr clip with 16 mm maximum opening; `JC-SL-5661` distinguishes Hoffman, Mohr and spring clip types. | NCERT sample identity, exact dimensions, tubing OD/wall-thickness fit, and the exact mechanism/variant offered. |

The route register is stored in `data/catalogues/phase4_1_physics_kit_052_vendor_enquiry_routes_2026_12_19.csv`. The suppliers are enquiry leads only; none is recorded as a current NCERT authorised supplier.

## Technical questions to send to each supplier

Ask the supplier to answer each item separately and mark unknown/not available rather than infer:

1. **Exact identity:** legal manufacturer/OEM name, brand, catalogue/model number, revision, and whether the respondent manufactures the offered unit or resells it.
2. **NCERT identity:** Is this exact model the same physical sample/specification supplied for NCERT Senior Secondary Physics Lab Kit (HSPLK), item serial 52, under the DEK specification? Answer **YES with documentary evidence / NO / CANNOT CONFIRM**. Do not accept a generic “similar” statement as proof.
3. **Dated visuals:** current front, back, side and top photographs with a ruler or scale visible; include a dimensioned drawing if available. Show the exact model being quoted and its marking/packaging.
4. **Materials:** metal/alloy/grade if known, surface finish/coating, corrosion-resistance statement and country of origin.
5. **Overall geometry:** overall length/width/height; ring/handle dimensions; arm and jaw length; jaw shape and contact width; minimum closed gap and maximum jaw opening. Report jaw opening as a clamp dimension only.
6. **Mechanism:** spring type and construction, how the operator opens/releases it, whether it has a latch/screw or only spring return, and measured actuation force if available.
7. **Tube compatibility:** state compatible tube material and **minimum/maximum tube outside diameter (OD)** and **wall thickness range as separate measurements**, with units and the basis for the range. A 16 mm jaw opening must not be reported as a 16 mm tube OD.
8. **Flow behaviour:** does it only stop/start flow (binary open/shut), or can the user set and hold intermediate flow? Identify the mechanism that enables any progressive adjustment.
9. **Resonance-tube method suitability:** can the exact offered model be gradually loosened and re-tightened to adjust water level in a rubber-tube resonance-tube arrangement? State what evidence or test supports the answer; do not answer from product name alone.
10. **Sample and commercial terms:** can one physical sample be inspected before any order; sample price, shipping, MOQ, current lead time and quote validity. This is an information request only, not a purchase commitment.
11. **Traceability documents:** product datasheet/catalogue page, manufacturer declaration, model/part number, and any applicable material/quality document that the supplier is prepared to provide.

## Ready-to-copy supplier email

**Subject:** Technical details and sample identity request — pinch clip / NCERT HSPLK item 52 (no purchase order)

Hello,

I am checking the technical identity and operating suitability of a pinch clip for an educational virtual-laboratory catalogue. Your listing for **[insert exact product code]** appears to be a possible functional comparator.

Could you please confirm the exact manufacturer/OEM, brand and model number, and answer whether the exact offered model is the same sample/specification as **NCERT Department of Educational Kits, Senior Secondary Physics Lab Kit (HSPLK), item serial 52**? Please reply “yes with evidence”, “no”, or “cannot confirm”; a functional similarity alone should not be represented as NCERT sample identity.

Please share dated front/back/side/top photographs with a ruler, a dimensioned drawing if available, material/grade and finish, overall dimensions, jaw profile/contact width, minimum closed gap and maximum jaw opening, and the spring/actuation mechanism.

Please state compatible tubing material, tube **outside-diameter range**, and **wall-thickness range separately** (with units). Also confirm whether the clip is only open/shut or can progressively regulate and hold intermediate flow. Please distinguish maximum jaw opening from compatible tube OD.

If available, please share a datasheet and advise whether one physical sample can be inspected before any purchase, along with sample cost and delivery terms. This is a technical information request only; **it is not an order or commitment to purchase**.

Thank you,  
[Name]  
[Institution / role, if applicable]  
[Reply email / phone]

## Ready-to-copy NCERT DEK reference query

**To:** `dek2022@ncert.nic.in`  
**Subject:** Clarification request — current reference/sample availability for Senior Secondary Physics Lab Kit item 52 (Pinch clip)

Dear Department of Educational Kits,

The DEK Senior Secondary Physics Lab Kit specification lists item serial 52 as a pinch clip with an “As per sample” specification. Could you please confirm whether the official item-52 reference sample, drawing or current technical specification is still available for inspection/reference? In particular, is there a current route to obtain the sample's front/side image or dimensional drawing, material/finish, jaw profile/opening and spring-mechanism details?

If the old 2023 empanelment/contract roster is no longer current, please point to the current official supplier/technical reference route, if one exists. I am requesting technical clarification only, not procurement or an institutional quotation.

Regards,  
[Name]  
[Reply email / phone]

## Evidence acceptance and decision gates

A supplier reply is not enough by itself to promote the catalogue candidate. Keep the existing `PARTIAL_ANALOGUE`, `NOT_PROMOTED`, zero-task-link state until all applicable gates are satisfied:

- **Identity:** exact OEM/model and any claim of NCERT item-52 identity are supported by documentary evidence or official DEK clarification.
- **Visual/construction:** dated photos/drawing show the actual offered model and dimensions, not a generic product-family image.
- **Tube fit:** actual resonance-tube hose OD and wall thickness are measured separately; the vendor's supported ranges are checked against those measurements. The hose measurements are currently **PENDING**.
- **Method:** confirmed operation supports the required gradual adjustment/holding behaviour, or the mismatch is recorded and the candidate remains unpromoted.
- **Review:** qualified Physics and laboratory-safety review is recorded before operational linkage or any physical-use claim.
- **Rights/procurement:** source/licence and procurement evidence are handled separately; a quotation or public listing is not proof of stock or approval.

## Current state and next action

- Supplier contact routes discovered: **3** (one official DEK reference route and two supplier routes).
- Enquiry state: **NOT SENT** for every route.
- Replies and physical samples: **NOT RECEIVED**.
- NCERT item-52 identity: **UNCONFIRMED**.
- KIT-052 promotion/task links: unchanged — **NOT_PROMOTED / 0**.
- Next action: obtain user authorization before sending, or have the user send the prepared messages. After any reply/sample arrives, add its dated evidence and attachments to a new review; do not overwrite the original source audit.
