import React from "react";

const AdminDashboard = () => {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">User Management</h2>
                <ul className="list-disc ml-6">
                    <li>View all users</li>
                    <li>Approve or suspend accounts</li>
                    <li>Assign roles</li>
                </ul>
            </section>
            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">Content Oversight</h2>
                <ul className="list-disc ml-6">
                    <li>Review posts and comments</li>
                    <li>Moderate reported content</li>
                    <li>Manage categories and tags</li>
                </ul>
            </section>
            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">Analytics</h2>
                <ul className="list-disc ml-6">
                    <li>View user activity</li>
                    <li>Monitor app performance</li>
                    <li>Export reports</li>
                </ul>
            </section>
            <section>
                <h2 className="text-xl font-semibold mb-2">Settings</h2>
                <ul className="list-disc ml-6">
                    <li>Update app configurations</li>
                    <li>Manage integrations</li>
                    <li>System logs</li>
                </ul>
            </section>
        </main>
    );
};

export default AdminDashboard;