import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { QuestionAnswers } from "../../components/chat/QuestionAnswers";

describe("QuestionAnswers", () => {
  it("renders stacked headers and answers", () => {
    render(
      <QuestionAnswers
        answers={[
          { header: "Tarea", answer: "Revisar contenido clínico" },
          { header: "Ampliación", answer: "Sugiéreme tú" },
        ]}
      />
    );

    expect(screen.getByText("Tarea")).toBeDefined();
    expect(screen.getByText("Revisar contenido clínico")).toBeDefined();
    expect(screen.getByText("Ampliación")).toBeDefined();
    expect(screen.getByText("Sugiéreme tú")).toBeDefined();
  });

  it("keeps semicolons and brackets in answers intact", () => {
    render(
      <QuestionAnswers
        answers={[
          { header: "Tarea", answer: "Revisar; no tocar [el resto]" },
        ]}
      />
    );

    expect(screen.getByText("Revisar; no tocar [el resto]")).toBeDefined();
  });
});
