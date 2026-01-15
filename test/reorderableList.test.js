import { ReorderableList } from "../reorderableList.js"

let list;
describe("Tests of ReorderableList class", () => {
	describe("count() function", () => {
		test("Single test for verification", () => {
			list = new ReorderableList([1, 2, 3, 4]);
			expect(list.count()).toBe(4);
		});
	});

	describe("move() function", () => {
		test("Moving an element from the start to the end.", () => {
			list = new ReorderableList([1, 2, 3, 4, 5]);
			list.move(0, 4);
			expect(list.arr).toEqual([5, 2, 3, 4, 1]);
		});

		test("Moving the first element to the second position.", () => {
			list = new ReorderableList([1, 2, 3, 4, 5]);
			list.move(0, 1);
			expect(list.arr).toEqual([2, 1, 3, 4, 5]);
		});

		test("Moving the last element to the thrid position.", () => {
			list = new ReorderableList([1, 2, 3, 4, 5]);
			list.move(4, 3);
			expect(list.arr).toEqual([1, 2, 3, 5, 4]);
		});

		test("Moving the last element to the same position.", () => {
			list = new ReorderableList([1, 2, 3, 4, 5]);
			list.move(1, 1);
			expect(list.arr).toEqual([1, 2, 3, 4, 5]);
		});

		test("Trying to move elements in an empty array.", () => {
			list = new ReorderableList([]);
			expect(() => { list.move(0, 1); }).toThrow();
		});

		test("Trying to move an element out of bounds.", () => {
			list = new ReorderableList([1]);
			expect(() => { list.move(0, 3); }).toThrow();
		});
	});

	describe("add() function", () => {
		test("Single test for verification", () => {
			list = new ReorderableList([1, 2]);
			list.add(3);
			expect(list.arr).toEqual([1, 2, 3]);
		});
	});

	describe("isFirstElement() function", () => {
		test("Single test for verification", () => {
			list = new ReorderableList([1, 2]);
			expect(list.isFirstElement(1)).toBe(true);
			expect(list.isFirstElement(2)).toBe(false);
		})
	});

	describe("isLastElement() function", () => {
		test("Single test for verification", () => {
			list = new ReorderableList([1, 2]);
			expect(list.isLastElement(2)).toBe(true);
			expect(list.isLastElement(1)).toBe(false);
		})
	});

	describe("isFirst/LastElement() with a single element", () => {
		list = new ReorderableList([0]);
		expect(list.isFirstElement(0)).toBe(true);
		expect(list.isLastElement(0)).toBe(true);
	});
});
