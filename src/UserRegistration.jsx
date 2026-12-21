import { useState } from "react";

// Department -> available job positions
const JOBS_BY_DEPARTMENT = {
  Accounting: ["Accountant", "Auditor", "Financial Analyst"],
  IT: ["Developer", "System Administrator", "QA Engineer"],
  "Human Resources": ["Recruiter", "HR Manager", "Training Specialist"],
  Marketing: ["Content Writer", "SEO Specialist", "Brand Manager"],
};

const GENDERS = ["Male", "Female", "Others"];
const HOBBIES = ["Music", "Movies", "Plastic Model"];
const DEPARTMENTS = Object.keys(JOBS_BY_DEPARTMENT);

// Default values used on first render and when Reset is clicked
const DEFAULT_FORM = {
  username: "",
  firstname: "",
  lastname: "",
  gender: GENDERS[0],
  hobbies: [],
  department: DEPARTMENTS[0],
  job: JOBS_BY_DEPARTMENT[DEPARTMENTS[0]][0],
};

export default function UserRegistration() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [submitted, setSubmitted] = useState(null); // null = hidden

  const jobOptions = JOBS_BY_DEPARTMENT[form.department];

  const handleText = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Changing the department updates the job options and selects the first one
  const handleDepartment = (e) => {
    const department = e.target.value;
    setForm((prev) => ({
      ...prev,
      department,
      job: JOBS_BY_DEPARTMENT[department][0],
    }));
  };

  const handleHobby = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      hobbies: checked
        ? [...prev.hobbies, value]
        : prev.hobbies.filter((h) => h !== value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Copy the values so later edits don't change what is displayed
    setSubmitted({ ...form, hobbies: [...form.hobbies] });
  };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setSubmitted(null);
  };

  return (
    <div className="ur-page">
      <style>{css}</style>

      <form className="ur-card" onSubmit={handleSubmit} onReset={handleReset}>
        <h2>User Registration</h2>

        <div className="ur-row">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            value={form.username}
            onChange={handleText}
            required
          />
        </div>

        <div className="ur-row">
          <label htmlFor="firstname">Firstname</label>
          <input
            id="firstname"
            name="firstname"
            value={form.firstname}
            onChange={handleText}
            required
          />
        </div>

        <div className="ur-row">
          <label htmlFor="lastname">Lastname</label>
          <input
            id="lastname"
            name="lastname"
            value={form.lastname}
            onChange={handleText}
            required
          />
        </div>

        <div className="ur-row">
          <span className="ur-label">Gender</span>
          <div className="ur-options">
            {GENDERS.map((g) => (
              <label key={g} className="ur-inline">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={handleText}
                />
                {g}
              </label>
            ))}
          </div>
        </div>

        <div className="ur-row">
          <span className="ur-label">Hobbies</span>
          <div className="ur-options">
            {HOBBIES.map((h) => (
              <label key={h} className="ur-inline">
                <input
                  type="checkbox"
                  value={h}
                  checked={form.hobbies.includes(h)}
                  onChange={handleHobby}
                />
                {h}
              </label>
            ))}
          </div>
        </div>

        <div className="ur-row">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={form.department}
            onChange={handleDepartment}
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="ur-row">
          <label htmlFor="job">Job Position</label>
          <select id="job" name="job" value={form.job} onChange={handleText}>
            {jobOptions.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
        </div>

        <div className="ur-actions">
          <button type="reset" className="ur-btn ur-reset">
            Reset
          </button>
          <button type="submit" className="ur-btn ur-submit">
            Submit
          </button>
        </div>

        {submitted && (
          <dl className="ur-result" aria-live="polite">
            <dt>Username</dt>
            <dd>{submitted.username}</dd>
            <dt>Firstname</dt>
            <dd>{submitted.firstname}</dd>
            <dt>Lastname</dt>
            <dd>{submitted.lastname}</dd>
            <dt>Gender</dt>
            <dd>{submitted.gender}</dd>
            <dt>Hobbies</dt>
            <dd>
              {submitted.hobbies.length > 0
                ? submitted.hobbies.join(", ")
                : "None selected"}
            </dd>
            <dt>Department</dt>
            <dd>{submitted.department}</dd>
            <dt>Job</dt>
            <dd>{submitted.job}</dd>
          </dl>
        )}
      </form>
    </div>
  );
}

const css = `
.ur-page {
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  background: #f1f3f6;
  min-height: 100vh;
  padding: 32px 16px;
  box-sizing: border-box;
  color: #1f2933;
}
.ur-card {
  max-width: 640px;
  margin: 0 auto;
  background: #fff;
  border: 1px solid #d5dae1;
  border-radius: 6px;
  padding: 24px 28px 28px;
}
.ur-card h2 {
  margin: 0 0 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid #d5dae1;
  font-size: 1.4rem;
}
.ur-row {
  display: grid;
  grid-template-columns: 130px 1fr;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.ur-row > label,
.ur-label {
  color: #52606d;
}
.ur-row input:not([type="radio"]):not([type="checkbox"]),
.ur-row select {
  padding: 6px 8px;
  font-size: 1rem;
  border: 1px solid #9aa5b1;
  border-radius: 3px;
  max-width: 260px;
  width: 100%;
  box-sizing: border-box;
}
.ur-options {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
}
.ur-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ur-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #d5dae1;
}
.ur-btn {
  padding: 8px 18px;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid transparent;
  cursor: pointer;
}
.ur-reset {
  background: #e4e7eb;
  border-color: #9aa5b1;
  color: #52606d;
}
.ur-submit {
  background: #1a3cf0;
  color: #fff;
}
.ur-btn:focus-visible,
.ur-row input:focus-visible,
.ur-row select:focus-visible {
  outline: 2px solid #1a3cf0;
  outline-offset: 2px;
}
.ur-result {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 6px 8px;
  margin: 24px 0 0;
  color: #52606d;
}
.ur-result dt { margin: 0; }
.ur-result dd { margin: 0; }
@media (max-width: 480px) {
  .ur-row, .ur-result { grid-template-columns: 1fr; }
}
`;
