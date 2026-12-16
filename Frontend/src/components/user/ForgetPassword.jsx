import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword } from "../../store/User/user-action";
import { userActions } from "../../store/User/user-slice";
import "../../css/ForgetPassword.css";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const { errors, loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (errors) {
      toast.error(errors);
      dispatch(userActions.clearErrors());
    }
  }, [errors, dispatch]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const ok = await dispatch(forgotPassword(email));
    if (ok) {
      toast.success("Password reset link sent to your email");
      setEmail("");
    }
  };

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow-lg" onSubmit={submitHandler}>
          <h1 className="password_title">Forgot Password</h1>
          <div className="form-group mb-3">
            <label htmlFor="email_field">Enter Email</label>
            <input
              type="email"
              id="email_field"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            id="forgot_password_button"
            type="submit"
            className="btn btn-block py-3 password-btn w-100"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Email"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
