"use strict";

MenuMadness.id = {
  name: "InDesign", badge: "Id", file: "Alpine Pass.indd",
  menus: parseMenuOutline(AdobeMenuOutlines.id).map(entry => entry.label),
  tasks: InDesignGuided.tasks
};

const StudioProjects = (() => {
  const packs = [ProjectPackA, ProjectPackB, ProjectPackC, ProjectPackD];
  const documents = new Map();
  const inDesignDocuments = new Map();
  const briefs = {ai: [...TransferBriefs.ai], ps: [...TransferBriefs.ps], id: []};

  for (const pack of [InDesignProjectsA, InDesignProjectsB, InDesignProjectsC]) {
    for (const task of pack.tasks) {
      briefs.id.push(task);
      inDesignDocuments.set(task.art, pack);
    }
  }
  for (const pack of packs) {
    for (const project of pack.projects) {
      documents.set(project.id, pack);
      for (const edition of ["ai", "ps"]) {
        const extension = edition === "ai" ? ".ai" : ".psd";
        briefs[edition].push({...project[edition], art: project.id, file: project.file + extension});
      }
    }
  }
  function paint(canvas, render) {
    const c = canvas.getContext("2d");
    c.save();
    try {
      c.setTransform(canvas.width / 720, 0, 0, canvas.height / 390, 0, 0);
      c.clearRect(0, 0, 720, 390);
      c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.lineCap = "round"; c.lineJoin = "round";
      render(c);
    } finally { c.restore(); }
    return true;
  }
  function draw(canvas, scene, edition, target) {
    if (edition === "id") {
      const pack = inDesignDocuments.get(scene);
      return pack ? paint(canvas, c => pack.draw(c, scene, target)) : false;
    }
    const pack = documents.get(scene);
    return pack ? paint(canvas, c => pack.draw(c, scene, edition, target)) : TransferArtwork.draw(canvas, scene, edition, target);
  }
  function drawGuided(canvas, task, edition, target) {
    if (edition === "id") return paint(canvas, c => InDesignGuided.draw(c, task.art, target));
    return AlpineArtwork.draw(canvas, task, edition, target);
  }
  return {briefs, draw, drawGuided};
})();
