import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updatePassword } from "../../store/User/user-action";
import { userActions } from "../../store/User/user-slice";
import "../../css/ForgetPassword.css";

const UpdatePassword = () => {
  const [passwordCurrent, setPasswordCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { errors, loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (errors) {
      toast.error(errors);
      dispatch(userActions.clearErrors());
    }
  }, [errors, dispatch]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== passwordConfirm) {
      toast.error("Passwords do not match");
      return;
    }
    const ok = await dispatch(
      updatePassword({ passwordCurrent, password, passwordConfirm })
    );
    if (ok) {
      toast.success("Password updated successfully");
      navigate("/profile");
    }
  };

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow-lg" onSubmit={submitHandler}>
          <h1 className="password_title">Update Password</h1>
          <div className="form-group mb-3">
            <label htmlFor="old_password_field">Current Password</label>
            <input
              type="password"
              id="old_password_field"
              className="form-control"
              value={passwordCurrent}
              onChange={(e) => setPasswordCurrent(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label htmlFor="new_password_field">New Password</label>
            <input
              type="password"
              id="new_password_field"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label htmlFor="confirm_password_field">Confirm Password</label>
            <input
              type="password"
              id="confirm_password_field"
              className="form-control"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-block py-3 password-btn w-100"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;
