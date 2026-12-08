/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from "react";
import {Context} from "../../main";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Spinner from "../Layout/Spinner";


const Jobs = () => {
    const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/job/getall", {
        withCredentials: true,
      })
      .then((res) => {
        setJobs(res.data);
      })
      .catch((error) => {
        console.log(error.response?.data?.message || error);
      })
      .finally(() => setLoading(false));
  }, []);
  if (!isAuthorized) {
    navigateTo("/login");
  }
    return(
        
    <section className="jobs page">
      <div className="container">
        <h1>ALL AVAILABLE JOBS</h1>
        {loading && <Spinner message="Loading jobs..." />}
        <div className="banner">
          {jobs.jobs &&
            jobs.jobs.map((element) => {
              return (
                <div className="card" key={element._id}>
                  <p>{element.title}</p>
                  <p>{element.category}</p>
                  <p>{element.country}</p>
                  <Link to={`/job/${element._id}`}>Job Details</Link>
                </div>
              );
            })}
        </div>
      </div>
    </section>

    );
};

export default Jobs
