import fs from "node:fs/promises";

const extract = async () => {
  const content = await fs.readFile("./envios.json");
  const json = JSON.parse(content);
  return json;
};

const validacions = async (data) => {
  //console.log(data.length);
  const valid = [];
  const arrayErrors = [];
  let viewId = {};

  for (let element of data) {
    if (!element.id || !Number.isInteger(element.id)) {
      arrayErrors.push(element);
      continue;
    }
    if (viewId[element.id]) {
      arrayErrors.push(element);
      continue;
    }
    if (!element.cliente) {
      arrayErrors.push(element);
      continue;
    }
    if (!element.peso_kg) {
      arrayErrors.push(element);
      continue;
    }
    if (typeof element.costo !== "number") {
      arrayErrors.push(element);
      continue;
    }
    if (element.estado === "Desconocido") {
      arrayErrors.push(element);
      continue;
    }

    viewId[element.id] = true;

    valid.push(element);
  }

  return {
    errors: arrayErrors,
    valid: valid,
  };
};

const transform = async (data) => {
  const transforms = [];
  for (let element of data) {
    element.cliente = element.cliente.toUpperCase().trim();
    element.ciudad_origen = element.ciudad_origen.toUpperCase().trim();
    element.ciudad_destino = element.ciudad_destino.toUpperCase().trim();
    element.tipo_envio = element.tipo_envio.toUpperCase().trim();
    element.estado = element.estado.toUpperCase().trim();

    transforms.push(element);
  }
  return transforms;
};

const load = async (data) => {
  const content = JSON.stringify(data, null, 2);
  await fs.writeFile("./envios_transformados.json", content, "utf-8");
};

const main = async () => {
  const data = await extract();
  const validations = await validacions(data);
  const transforms = await transform(validations.valid);
  await load(transforms);
};

await main();

// console.log(await validacions(await extract()));
