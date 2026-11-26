import type { QuestionAnswer } from "../../chat/types";

interface QuestionAnswersProps {
  answers: QuestionAnswer[];
}

export function QuestionAnswers({ answers }: QuestionAnswersProps) {
  return (
    <dl
      className="space-y-1 border-l-2 border-l-primary pl-2.5"
      aria-label="Selected answers"
    >
      {answers.map((item, index) => (
        <div key={`${item.header}-${index}`} className="py-0.5">
          <dt className="text-[10px] uppercase tracking-wider text-primary">
            {item.header}
          </dt>
          <dd className="mt-0.5 whitespace-pre-wrap break-words text-foreground">
            {item.answer}
          </dd>
        </div>
      ))}
    </dl>
  );
}
