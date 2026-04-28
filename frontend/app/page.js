'use client';

import { useState, useEffect } from 'react';
import IssueCard from '../components/IssueCard';
import ReportForm from '../components/ReportForm';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/issues';

// Mock logged-in user
const mockUser = {
  id: 'user123',
  name: 'John Doe',
  homeWard: '10', // Changed to 10 to match existing issues
};

export default function Home() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setIssues(response.data.issues);
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const handleVote = async (issueId, voteType) => {
    try {
      await axios.patch(`${API_URL}/${issueId}/vote`, { voteType });
      fetchIssues(); // Refresh the list
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const handleDelete = async (issueId) => {
    try {
      await axios.delete(`${API_URL}/${issueId}`, {
        data: { userId: mockUser.id }
      });
      fetchIssues(); // Refresh the list
    } catch (error) {
      console.error('Error deleting issue:', error);
      alert(error.response?.data?.error || 'Failed to delete issue');
    }
  };

  const handleIssueCreated = () => {
    setShowForm(false);
    fetchIssues();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Civic Issue Feed</h1>
          <p className="text-blue-100 mt-1">
            Logged in as: {mockUser.name} (Ward {mockUser.homeWard})
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Report Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            {showForm ? 'Cancel' : 'Report New Issue'}
          </button>
        </div>

        {/* Report Form */}
        {showForm && (
          <div className="mb-8">
            <ReportForm onIssueCreated={handleIssueCreated} />
          </div>
        )}

        {/* Issues Feed */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Issues Feed ({issues.length})
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Sorted by urgency score (highest first)
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-gray-500">Loading issues...</div>
          </div>
        ) : issues.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500">No issues reported yet. Be the first!</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue) => (
              <IssueCard
                key={issue._id}
                issue={issue}
                user={mockUser}
                onVote={handleVote}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
