"use strict";

const MenuMadness = {
  ai: {
    name: "Illustrator", badge: "Ai", file: "Alpine Pass.ai",
    menus: ["File", "Edit", "Object", "Type", "Select", "Effect", "View", "Window", "Help"],
    tasks: [
      {
        art: "clip", title: "Clip the landscape into a circle.",
        brief: "A vector circle sits in front of the landscape. Both are selected. Use the circle as a clipping mask while keeping the landscape editable.",
        path: ["Object", "Clipping Mask", "Make"],
        hint: "Think about the menu for working with whole vector objects, including grouping and arranging them.",
        why: "The frontmost vector shape becomes the clipping path. The landscape beyond its edge stays in the artwork.",
        before: "The selected circle sits over the rectangular landscape.", target: "Only the part of the landscape inside the circle is visible."
      },
      {
        art: "letters", title: "Turn the wordmark into paths.",
        brief: "The words ALPINE PASS are live type. You need individual letter outlines so you can reshape the A with the Direct Selection tool.",
        path: ["Type", "Create Outlines"],
        hint: "Start where Illustrator keeps commands for working with text.",
        why: "Create Outlines turns the selected characters into vector paths. Their anchor points can now be moved individually.",
        before: "The wordmark is selected as live text.", target: "Anchor points trace the letterforms in the wordmark."
      },
      {
        art: "markers", title: "Select every coral trail marker.",
        brief: "One coral marker is selected. The badge sheet has several separate shapes with the exact same fill. Select the matching shapes in one operation.",
        path: ["Select", "Same", "Fill Color"],
        hint: "You want to expand the current selection using a shared property.",
        why: "Same compares the other objects with the selected marker. Fill Color limits the match to its fill.",
        before: "One of the three coral markers is selected.", target: "All three coral markers are selected. The teal and gold markers remain untouched."
      },
      {
        art: "outline", title: "See the paths behind the color.",
        brief: "Inspect how the overlapping mountain shapes are constructed. Switch the document to Outline view while keeping its fills intact.",
        path: ["View", "Outline"],
        hint: "This changes the way the document is displayed.",
        why: "Outline view displays vector edges. Return to Preview to see the filled artwork again.",
        before: "Solid fills overlap to form the mountain landscape.", target: "The same landscape is displayed as thin path outlines."
      },
      {
        art: "shadow", title: "Give the patch a soft shadow.",
        brief: "Add an editable drop shadow to the selected trail patch. You want to adjust its blur and offset later in the Appearance panel.",
        path: ["Effect", "Stylize", "Drop Shadow"],
        hint: "The command adds a live treatment to the appearance of the selected artwork.",
        why: "Drop Shadow adds a live effect. Its settings can be reopened from the Appearance panel.",
        before: "The circular trail patch sits flat on the card.", target: "A soft, offset shadow appears behind the patch."
      },
      {
        art: "pathfinder", title: "Find the panel that contains Unite.",
        brief: "Two overlapping shapes are selected. Open the Pathfinder panel so you can use its Unite shape mode.",
        path: ["Window", "Pathfinder"],
        hint: "Think of the menu that shows and hides workspace panels.",
        why: "Window opens Pathfinder. Unite is a control inside that panel.",
        before: "Two overlapping trail-marker shapes are selected on the artboard.", target: "The Pathfinder panel is open beside the shapes, ready for Unite."
      },
      {
        art: "recolor", title: "Give the badge a dusk palette.",
        brief: "Change several colors in the selected illustration together. Open Recolor Artwork to map the original colors to a new palette.",
        path: ["Edit", "Edit Colors", "Recolor Artwork"],
        hint: "Think of changing existing artwork and its color relationships.",
        why: "Recolor Artwork maps the selected colors together, so the shapes keep their positions while the palette changes.",
        before: "The badge uses a warm orange sky and teal mountains.", target: "The same badge uses a lavender sky and plum mountain shadows."
      },
      {
        art: "scales", title: "Export the artboard at two sizes.",
        brief: "The trail club needs 1× and 2× PNGs of the same artboard. Open Export for Screens so you can generate both.",
        path: ["File", "Export", "Export for Screens"],
        hint: "Your artwork is finished. Look where you send copies out of the document.",
        why: "Export for Screens lets you choose the artboard, add multiple scales, and export both files together.",
        before: "One finished Alpine Pass artboard is ready for export.", target: "Two PNGs contain the same artwork at 1× and 2×."
      }
    ]
  },
  ps: {
    name: "Photoshop", badge: "Ps", file: "Alpine Pass.psd",
    menus: ["File", "Edit", "Image", "Layer", "Type", "Select", "Filter", "View", "Plugins", "Window", "Help"],
    tasks: [
      {
        art: "clip", title: "Clip the landscape into a circle.",
        brief: "The landscape layer is selected directly above a filled circle shape layer. Clip the landscape to the circle on the layer beneath it.",
        path: ["Layer", "Create Clipping Mask"],
        hint: "The circle underneath controls the visibility of the layer directly above it.",
        why: "The opaque circle on the base layer reveals the landscape above it. The rest of the landscape layer is hidden.",
        before: "The rectangular landscape layer covers the circle layer underneath.", target: "Only the part of the landscape inside the circle is visible."
      },
      {
        art: "canvas", title: "Make room around the postcard.",
        brief: "Add an equal transparent margin on all four sides. Keep the postcard pixels at their original size and use a centered anchor.",
        path: ["Image", "Canvas Size"],
        hint: "Think about the dimensions of the entire document.",
        why: "Canvas Size expands the document boundary. A centered anchor distributes the extra space around the existing artwork.",
        before: "The postcard artwork reaches the edges of the document.", target: "The document has transparent space around the same-size postcard."
      },
      {
        art: "markers", title: "Select the coral pixels by color.",
        brief: "The markers are painted on one pixel layer. Sample a coral marker in Color Range to select similarly colored pixels across the sheet.",
        path: ["Select", "Color Range"],
        hint: "The result will be an active pixel selection that you can refine.",
        why: "Color Range uses a sampled color and a fuzziness setting to build a selection across the image.",
        before: "The single pixel layer contains coral, teal, and gold markers.", target: "A selection boundary traces the three coral markers."
      },
      {
        art: "blur", title: "Soften the landscape behind the type.",
        brief: "The landscape layer is active. Apply Gaussian Blur with a radius you control while the lettering on its own layer stays sharp.",
        path: ["Filter", "Blur", "Gaussian Blur"],
        hint: "Look for the menu that contains image-processing effects.",
        why: "Gaussian Blur softens detail on the active layer. The separate wordmark keeps its crisp edges.",
        before: "The landscape and the wordmark both have sharp edges.", target: "The landscape is softened, while ALPINE PASS stays sharp."
      },
      {
        art: "transform", title: "Scale and rotate the trail patch.",
        brief: "The patch is on its own layer. Use Free Transform to make it smaller and tilt it without rotating the rest of the postcard.",
        path: ["Edit", "Free Transform"],
        hint: "Use the same menu that contains common editing commands such as Cut and Paste.",
        why: "Free Transform gives the selected layer a bounding box for scaling and rotation in the same operation.",
        before: "The large patch is upright on the postcard.", target: "The patch is smaller and tilted. The postcard lettering stays level."
      },
      {
        art: "letters", title: "Turn the type layer into a shape.",
        brief: "The wordmark is still editable text. Convert it to a vector shape layer so you can adjust its letter contours with the Direct Selection tool.",
        path: ["Type", "Convert to Shape"],
        hint: "Look for the commands that act specifically on typography.",
        why: "Convert to Shape changes the active type layer into a shape layer with editable vector paths.",
        before: "The wordmark is selected as editable type.", target: "Vector anchor points trace the converted letter shapes."
      },
      {
        art: "history", title: "Open the list of recent edits.",
        brief: "Find the History panel so you can inspect earlier document states from this session and decide which edit to revisit.",
        path: ["Window", "History"],
        hint: "This command brings a workspace panel into view.",
        why: "Window gives access to the History panel. Each listed state represents a point in this document’s editing session.",
        before: "The postcard is visible with the History panel closed.", target: "The History panel lists the recent editing states."
      },
      {
        art: "png", title: "Export a transparent PNG.",
        brief: "The finished patch has a transparent background. Open Export As to choose PNG and check the Transparency option before saving a copy.",
        path: ["File", "Export", "Export As"],
        hint: "Choose the menu that contains the document’s saving and export commands.",
        why: "Export As lets you choose PNG and preserve transparency while keeping the layered Photoshop document available.",
        before: "The isolated patch has transparent corners in the Photoshop document.", target: "The exported PNG retains the transparent corners around the patch."
      }
    ]
  }
};

// A second round asks students to recognize the operation from an unfamiliar design.
const TransferBriefs = {
  ai: [
    { art: "yearbook", file: "Senior Spotlight.ai", title: "Fit Jordan’s portrait into the yearbook frame.",
      brief: "The rectangular portrait and the circle in front of it are selected. Show the photo only inside the circle so the original image can still be repositioned.",
      path: ["Object", "Clipping Mask", "Make"], hint: "Use the frontmost vector object as the boundary for the artwork behind it.",
      why: "Make uses the selected circle as a clipping path. The full portrait stays inside the clipping group.",
      before: "The rectangular portrait extends past the circular guide.", target: "The circular portrait fits the Senior Spotlight layout." },
    { art: "theatre", file: "Bravo Playbill.ai", title: "Prepare BRAVO for custom lettering.",
      brief: "The theatre designer wants to reshape individual corners of these letters with Direct Selection. The word is selected and still types like ordinary text. Make its letter edges editable.",
      path: ["Type", "Create Outlines"], hint: "Look for the type command that turns glyphs into vector paths.",
      why: "Create Outlines turns the word into grouped vector letter shapes. Their anchor points can be moved with Direct Selection.",
      before: "BRAVO is selected as a single line of live type.", target: "Individual anchor points are visible along the BRAVO letterforms." },
    { art: "market", file: "Makers Market.ai", title: "Pick out the tomato-red tags.",
      brief: "One red paper tag is selected. Add the other tag shapes with that exact fill to the selection in one operation, leaving the gold and teal tags alone.",
      path: ["Select", "Same", "Fill Color"], hint: "Use the selected tag as a sample and match one of its appearance attributes.",
      why: "Select › Same › Fill Color uses the selected shape’s fill to find the other matching vector objects.",
      before: "One tomato-red tag is selected on the six-tag sheet.", target: "All three tomato-red tags have selection outlines." },
    { art: "concert", file: "After Hours.ai", title: "Move the jazz poster into an evening palette.",
      brief: "The full poster illustration is selected. Map several existing colors to a new set together, keeping the positions, lettering, and shapes intact.",
      path: ["Edit", "Edit Colors", "Recolor Artwork"], hint: "Look for a way to remap the colors already used throughout a selection.",
      why: "Recolor Artwork maps multiple original colors to replacements in one place. The vector shapes stay editable.",
      before: "The poster uses a warm daytime palette.", target: "The same After Hours poster uses its evening palette." },
    { art: "gallery", file: "Open Frame.ai", title: "Deliver the gallery graphic at two sizes.",
      brief: "The web team needs PNGs of this artboard at its original size and at double size. Find the command that queues both scales in one export.",
      path: ["File", "Export", "Export for Screens"], hint: "Find the artboard export workflow that accepts more than one scale per run.",
      why: "Export for Screens can output the same artboard at 1× and 2× in one operation.",
      before: "The Open Frame gallery graphic occupies one artboard.", target: "The same gallery graphic is exported at 1× and 2×." }
  ],
  ps: [
    { art: "yearbook", file: "Senior Spotlight.psd", title: "Fit Jordan’s portrait into the yearbook frame.",
      brief: "The active portrait layer sits immediately above a filled circle on its own layer. Make the circle reveal the photo inside its edge while keeping both layers editable.",
      path: ["Layer", "Create Clipping Mask"], hint: "Use the opaque area of the layer beneath the photo to control where the photo shows.",
      why: "Create Clipping Mask uses the circle layer beneath the portrait as its base. You can still reposition the portrait.",
      before: "The portrait has rectangular edges on the yearbook page.", target: "Jordan’s portrait appears inside the circular frame." },
    { art: "theatre", file: "Bravo Playbill.psd", title: "Prepare BRAVO for custom lettering.",
      brief: "The playbill title is still a type layer. Turn it into an editable vector shape layer so the designer can move individual points on the letters.",
      path: ["Type", "Convert to Shape"], hint: "The active layer contains text. Find the operation that changes its layer type into a shape.",
      why: "Convert to Shape replaces the active type layer with a shape layer whose vector points can be edited.",
      before: "BRAVO is selected as editable text.", target: "Vector anchor points follow the edges of the BRAVO letterforms." },
    { art: "market", file: "Makers Market.psd", title: "Pick out the tomato-red tags.",
      brief: "All six tags are painted on one pixel layer. Sample the red paper to select that color throughout the sheet, with a tolerance you can fine-tune.",
      path: ["Select", "Color Range"], hint: "Find a pixel-selection command with a color sampler and a Fuzziness control.",
      why: "Color Range builds a selection from sampled pixels. Fuzziness controls how far the selection extends into similar colors.",
      before: "The printed sheet shows six red, teal, and gold tags.", target: "Selection boundaries trace the red paper on the three matching tags." },
    { art: "concert", file: "After Hours.psd", title: "Give the jazz poster room to breathe.",
      brief: "The poster sits on an unlocked layer. Expand the document equally on all four sides, adding transparent space while the poster itself stays exactly the same size.",
      path: ["Image", "Canvas Size"], hint: "Change the document boundary and keep the anchor in the center.",
      why: "Canvas Size changes the surrounding document area. A centered anchor distributes the additional space equally.",
      before: "The after-hours poster fills its document.", target: "A transparent margin surrounds the original-size poster." },
    { art: "gallery", file: "Open Frame.psd", title: "Hand off a transparent gallery emblem.",
      brief: "The gallery needs a PNG with clear corners for its website. Open the export preview where you can explicitly select PNG and inspect Transparency before saving.",
      path: ["File", "Export", "Export As"], hint: "Look for a configurable export preview with file-format and transparency controls.",
      why: "Export As lets you select PNG and check Transparency before writing the copy.",
      before: "The layered gallery emblem has a transparent background.", target: "The PNG preview preserves the clear space around the Open Frame emblem." }
  ]
};
