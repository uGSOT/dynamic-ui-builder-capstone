import { render, screen } from "@testing-library/react";
import PropsReferenceTable from "./PropsReferenceTable.jsx";

describe("PropsReferenceTable", () => {
  it("returns nothing when there is no schema", () => {
    const { container } = render(<PropsReferenceTable propSchema={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders every default-value formatting branch", () => {
    const longString = "x".repeat(60);
    const propSchema = {
      props: [
        { name: "nullDefault", type: "string", default: null, allowedValues: "-" },
        { name: "emptyString", type: "string", default: "", allowedValues: "-" },
        { name: "longString", type: "string", default: longString, allowedValues: "-" },
        { name: "shortString", type: "string", default: "hi", allowedValues: "-" },
        { name: "num", type: "number", default: 42, allowedValues: "-" },
        { name: "bool", type: "boolean", default: true, allowedValues: "-" },
        { name: "emptyArr", type: "array", default: [], allowedValues: "-" },
        {
          name: "faqArr",
          type: "array",
          default: [{ question: "Q?", answer: "A" }],
          allowedValues: "-",
        },
        {
          name: "catArr",
          type: "array",
          default: [{ name: "Cat" }],
          allowedValues: "-",
        },
        { name: "plainArr", type: "array", default: [1, 2, 3], allowedValues: "-" },
        { name: "obj", type: "object", default: { a: 1 }, allowedValues: "-" },
        { name: "fn", type: "function", default: () => {}, allowedValues: "-" },
      ],
      styles: [],
    };

    render(<PropsReferenceTable propSchema={propSchema} />);

    expect(screen.getByText("Supported props")).toBeInTheDocument();
    expect(screen.getByText("—")).toBeInTheDocument();
    expect(screen.getByText('""')).toBeInTheDocument();
    expect(screen.getByText('"hi"')).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText("true")).toBeInTheDocument();
    expect(screen.getByText("[]")).toBeInTheDocument();
    expect(screen.getByText("[1 FAQ items]")).toBeInTheDocument();
    expect(screen.getByText("[1 categories]")).toBeInTheDocument();
    expect(screen.getByText("Array(3)")).toBeInTheDocument();
    expect(screen.getByText("Object")).toBeInTheDocument();
  });
});
