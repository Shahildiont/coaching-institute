import { Link } from "react-router";
import Catalog, { Row } from "../components/Catalog";
import { tidy } from "../components/format";
import { getPublicTests } from "../services/publicService";

function Quiz() {
  return (
    <Catalog
      title="Take a test and see where you stand"
      intro="Every test is timed, like the real exam. You see your score as soon as you finish."
      load={getPublicTests}
      listKey="quizzes"
      noun="tests"
      groupBy="examType"
      searchIn={["title", "examType", "status"]}
    >
      {(test) => {
        const closed = ["closed", "ended", "inactive"].includes(test.status?.toLowerCase());
        return (
          <Row
            title={test.title}
            text={tidy(test.description)}
            facts={[
              ["Questions", test.totalQuestions ?? "Not set"],
              ["Time", test.duration ? `${test.duration} min` : "Not set"],
              ["Marks", test.totalMarks ?? "Not set"],
            ]}
            actions={
              closed ? <p className="font-medium text-muted">Closed</p> : <Link to={`/quiz/${test._id}`} className="btn">Start test</Link>
            }
          />
        );
      }}
    </Catalog>
  );
}

export default Quiz;
