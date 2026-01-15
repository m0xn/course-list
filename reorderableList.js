export class ReorderableList {
	#arr = [];

	constructor(elements) {
		this.#arr = elements;
	}

	get arr() { return this.#arr; } // Testing purposes

	count() { return this.#arr.length; }

	move(from, to) {
		if (from < 0 || from > this.#arr.length ||
			to < 0 || to > this.#arr.length)
			throw new Error("Index out of bounds. 'from and to' must be between 0 and array length");

		const temp = this.#arr[to];
		this.#arr[to] = this.#arr[from];
		this.#arr[from] = temp;
	}

	add(element) { this.#arr.push(element); }
	isFirstElement(element) { return element === this.#arr[0]; }
	isLastElement(element) { return element === this.#arr[this.#arr.length - 1]; }
}
