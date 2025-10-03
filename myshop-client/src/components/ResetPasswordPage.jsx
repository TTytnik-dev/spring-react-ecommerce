import React from 'react';
import {useNavigate, useSearchParams} from "react-router-dom";
import ResetPasswordForm from '../components/ResetPasswordForm';

function ResetPasswordPage() {
    const [params] = useSearchParams();
    const token = params.get("token");
    const  navigate = useNavigate();

    const handleClose = () => {

        navigate('/');
    };

    if (!token) {
        return (
            <div style={{ padding: 30 }}>
                <h3>Invalid or missing token</h3>
                <p>The reset link is invalid or expired.</p>
            </div>
        );
    }

    return <ResetPasswordForm token={token} onClose={handleClose} />;
}

export default ResetPasswordPage;

