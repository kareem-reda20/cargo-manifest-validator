function normalizeUnits(manifest) {
  const newManifest = { ...manifest };
  if (newManifest.unit === "lb") {
    newManifest.weight *= 0.45;
    newManifest.unit = "kg";
  }
  return newManifest;
}

function validateManifest(manifest) {
  const reqprop = ["containerId", "destination", "weight", "unit", "hazmat"];
  const errors = {};
  const newManifest = { ...manifest };

  for (let i = 0; i < reqprop.length; i++) {
    const prop = reqprop[i];

    if (!(prop in newManifest)) {
      errors[prop] = "Missing";
    } else {
      const val = newManifest[prop];

      if (val === null || val === undefined) {
        errors[prop] = "Invalid";
      } else if (prop === "containerId" && (!Number.isInteger(val) || val <= 0)) {
        errors[prop] = "Invalid";
      } else if (prop === "destination" && (typeof val !== "string" || val.trim() === "")) {
        errors[prop] = "Invalid";
      } else if (prop === "weight" && (typeof val !== "number" || val <= 0 || Number.isNaN(val))) {
        errors[prop] = "Invalid";
      } else if (prop === "unit" && (val !== "kg" && val !== "lb")) {
        errors[prop] = "Invalid";
      } else if (prop === "hazmat" && typeof val !== "boolean") {
        errors[prop] = "Invalid";
      }
    }
  }

  return errors;
}

function processManifest(manifest) {
  const errors = validateManifest(manifest);

  if (Object.keys(errors).length === 0) {
    const normalized = normalizeUnits(manifest);
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalized.weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  }
}
console.log(normalizeUnits({ containerId: 68, destination: "Salinas", weight: 101, unit: "lb", hazmat: true }));

console.log(validateManifest({ containerId: 1, destination: "Santa Cruz", weight: 304, unit: "kg", hazmat: false }));

processManifest({ containerId: 55, destination: "Carmel", weight: 400, unit: "lb", hazmat: false });