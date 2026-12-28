import { Link } from "react-router";
import Catalog, { Row } from "../components/Catalog";
import { rupees, tidy } from "../components/format";
import { getPublicCourses } from "../services/publicService";

function Courses() {
  return (
    <Catalog
      title="Courses for JEE and NEET"
      intro="Each course comes with practice tests. A good score can earn you a discount on the fee."
      load={getPublicCourses}
      listKey="courses"
      noun="courses"
      groupBy="category"
      searchIn={["title", "category", "mode"]}
    >
      {(course) => (
        <Row
          title={course.title}
          text={tidy(course.description) || "Details are coming soon."}
          facts={[
            ["Fee", course.price ? rupees(course.price) : "Ask us"],
            ["Length", course.duration || "Ask us"],
            ["Classes", tidy((course.mode || "offline").toUpperCase())],
          ]}
          actions={
            <>
              <Link to={`/courses/${course._id}/payment`} className="btn">Join course</Link>
              <Link to="/enquire" state={{ course: course.title }} className="btn btn-quiet">Ask about it</Link>
            </>
          }
        />
      )}
    </Catalog>
  );
}

export default Courses;
