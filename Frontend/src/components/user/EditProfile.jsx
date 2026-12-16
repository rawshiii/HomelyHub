
import React, { Fragment, useEffect, useState } from "react";
import "../../css/Profile.css";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../store/User/user-action";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { userActions } from "../../store/User/user-slice";

const EditProfile = () => {
    const { user, errors, loading } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [avatarPreview, setAvatarPreview] = useState(
        user?.avatar?.url || "https://i.pravatar.cc/150?img=3"
    );

    const originalUserData = {
        name: user?.name || "",
        phoneNumber: user?.phoneNumber || "",
        avatar: user?.avatar?.url || ""
    };

    const form = useForm({
        defaultValues: {
            name: user?.name || "",
            phoneNumber: user?.phoneNumber || "",
            avatar: ""
        },
        onSubmit: async ({ value }) => {
            const updatedFields = {};

            if (value.name !== originalUserData.name) {
                updatedFields.name = value.name;
            }

            if (value.phoneNumber !== originalUserData.phoneNumber) {
                updatedFields.phoneNumber = value.phoneNumber;
            }

            if (value.avatar) {
                updatedFields.avatar = value.avatar;
            }

            if (Object.keys(updatedFields).length === 0) {
                toast("No changes made");
                return;
            }

            const success = await dispatch(updateUser(updatedFields));

            if (success) {
                toast.success("Profile updated successfully");
                navigate("/profile");
            } else {
                toast.error("Profile update failed");
            }
        }
    });

    useEffect(() => {
        if (user) {
            form.setFieldValue("name", user.name || "");
            form.setFieldValue("phoneNumber", user.phoneNumber || "");
            form.setFieldValue("avatar", "");
            setAvatarPreview(
                user?.avatar?.url || "https://i.pravatar.cc/150?img=3"
            );
        }
    }, [user]);

    useEffect(() => {
        if (errors) {
            toast.error(errors);
            dispatch(userActions.clearErrors());
        }
    }, [errors, dispatch]);

    const onChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setAvatarPreview(reader.result);
            form.setFieldValue("avatar", reader.result);
        };

        reader.readAsDataURL(file);
    };

    return (
        <Fragment>
            <div className="row wrapper">
                <div className="col-10 col-lg-5 updateprofile">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            form.handleSubmit();
                        }}
                    >
                        <h1 className="mt-2 mb-5">Update Profile</h1>

                        <form.Field name="name">
                            {(field) => (
                                <div className="form-group">
                                    <label htmlFor="name_field">Name</label>
                                    <input
                                        type="text"
                                        id="name_field"
                                        className="form-control"
                                        value={field.state.value}
                                        onChange={(e) =>
                                            field.handleChange(e.target.value)
                                        }
                                    />
                                </div>
                            )}
                        </form.Field>

                        <form.Field name="phoneNumber">
                            {(field) => (
                                <div className="form-group">
                                    <label htmlFor="phone_field">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone_field"
                                        className="form-control"
                                        value={field.state.value}
                                        onChange={(e) =>
                                            field.handleChange(e.target.value)
                                        }
                                    />
                                </div>
                            )}
                        </form.Field>

                        <form.Field name="avatar">
                            {(field) => (
                                <div className="form-group">
                                    <label htmlFor="avatar_upload">Avatar</label>

                                    <div className="d-flex align-items-center">
                                        <figure className="avatar mr-3 item-rtl">
                                            <img
                                                src={avatarPreview}
                                                className="rounded-circle"
                                                alt="Avatar Preview"
                                            />
                                        </figure>

                                        <div className="custom-file">
                                            <input
                                                type="file"
                                                name={field.name}
                                                className="custom-file-input"
                                                id="avatar_upload"
                                                accept="image/*"
                                                onChange={onChange}
                                            />
                                            <label
                                                className="custom-file-label"
                                                htmlFor="avatar_upload"
                                            >
                                                Choose Avatar
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </form.Field>

                        <button
                            type="submit"
                            className="update-btn btn-block"
                            disabled={loading}
                        >
                            {loading ? "Updating..." : "Update Profile"}
                        </button>
                    </form>
                </div>
            </div>
        </Fragment>
    );
};

export default EditProfile;
