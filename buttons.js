const baseBtn = (id, char) => {
	const btnElement = document.createElement("button");

	btnElement.setAttribute("id", id);
	btnElement.setAttribute("class", "ctrlBtn");

	btnElement.innerText = char;

	return btnElement;
}

const upBtn = baseBtn("up", "U");
const downBtn = baseBtn("up", "U");
const paletteBtn = baseBtn("up", "U");

export { upBtn, downBtn, paletteBtn };
