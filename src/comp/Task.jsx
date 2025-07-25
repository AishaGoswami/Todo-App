import React from "react";
import TaskCss from "./task.module.css";

const Task = (props) => {
  const { ctask, ttask } = props;
  return (
    <div>
      <section className={TaskCss.task_container}>
        <div className={TaskCss.task_heading}>Task Complete
        </div>

        <div className={TaskCss.task_complete}>2/3
          {ctask}/{ttask}
        </div>
      </section>
    </div>
  );
};

export default Task;