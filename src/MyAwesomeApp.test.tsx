import { render } from "@testing-library/react";
import { describe, test } from "vitest";
import { MyAwesomeApp } from "./MyAwesomeApp";


describe("MyAwesomeApp", () => {
    test("should render firstName and lastName ", () => {
        const algo = render(<MyAwesomeApp/>);
        console.log(algo)
    });
})