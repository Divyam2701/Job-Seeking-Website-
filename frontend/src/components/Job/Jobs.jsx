/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from "react";
import {Context} from "../../main";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Jobs = () => {
    const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();

  const fetchJobs = (filters = {}) => {
    axios
      .get("http://localhost:3000/api/v1/job/getall", {
        params: filters,
        withCredentials: true,
      })
      .then((res) => {
        setJobs(res.data);
      })
      .catch((error) => {
        console.log(error.response?.data?.message || error);
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const filters = {};
    if (keyword.trim()) filters.keyword = keyword.trim();
    if (location.trim()) filters.location = location.trim();
    fetchJobs(filters);
  };

  const handleReset = () => {
    setKeyword("");
    setLocation("");
    fetchJobs();
  };

  if (!isAuthorized) {
    navigateTo("/login");
  }
    return(
        
    <section className="jobs page">
      <div className="container">
        <h1>ALL AVAILABLE JOBS</h1>
        <form className="job_filters" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Keyword (title, category...)"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <input
            type="text"
            placeholder="Location (country or city)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button type="submit">Search</button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </form>
        <div className="banner">
          {jobs.jobs && jobs.jobs.length === 0 && (
            <h4>No jobs match your search.</h4>
          )}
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
