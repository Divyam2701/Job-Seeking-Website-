/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from "react";
import {Context} from "../../main";
import api, { endpoints } from "../../api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Jobs = () => {
    const [jobs, setJobs] = useState([]);
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();
  useEffect(() => {
    try {
      api
        .get(endpoints.jobs)
        .then((res) => {
          setJobs(res.data);
        });
    } catch (error) {
      console.log(error);
    }
  }, []);
  if (!isAuthorized) {
    navigateTo("/login");
  }
    return(
        
    <section className="jobs page">
      <div className="container">
        <h1>ALL AVAILABLE JOBS</h1>
        <div className="banner">
          {jobs.jobs &&
            jobs.jobs.map((element) => {
              return (
                <div className="card" key={element._id}>
                  <p>{element.title}</p>
                  <p>{element.category}</p>
                  <p>{element.country}</p>
                  <Link to={`/jobs/${element._id}`}>Job Details</Link>
                </div>
              );
            })}
        </div>
      </div>
    </section>

    );
};

export default Jobs
