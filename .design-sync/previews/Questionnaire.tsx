import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireTitle,
} from "component-library"

const items = [{ name: "role" }, { name: "team" }, { name: "confirm" }]

export function Default() {
  return (
    <Questionnaire className="w-80" items={items} defaultItem="role">
      <QuestionnaireProgress>Question 1 of 3</QuestionnaireProgress>
      <QuestionnaireItem name="role">
        <QuestionnaireTitle>What&apos;s your role?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="design">Design</QuestionnaireChoice>
          <QuestionnaireChoice value="engineering">
            Engineering
          </QuestionnaireChoice>
          <QuestionnaireChoice value="product">Product</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireNext />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

export function TextInput() {
  return (
    <Questionnaire className="w-80" items={items} defaultItem="team">
      <QuestionnaireProgress>Question 2 of 3</QuestionnaireProgress>
      <QuestionnaireItem name="team">
        <QuestionnaireTitle>What team are you on?</QuestionnaireTitle>
        <QuestionnaireInput placeholder="e.g. Platform" defaultValue="Design Systems" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
