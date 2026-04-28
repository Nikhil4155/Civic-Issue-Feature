'use client';

import { useState, useEffect } from 'react';
import IssueCard from '../components/IssueCard';
import ReportForm from '../components/ReportForm';
import FilterBar from '../components/FilterBar';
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
  const [filteredIssues, setFilteredIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({
    category: null,
    urgency: null,
    ward: '',
  });

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setIssues(response.data.issues);
      setFilteredIssues(response.data.issues);
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  // Apply filters whenever filters or issues change
  useEffect(() => {
    let filtered = [...issues];

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(issue => issue.category === filters.category);
    }

    // Filter by urgency
    if (filters.urgency) {
      filtered = filtered.filter(issue => 
        issue.urgencyScore >= filters.urgency.min && 
        issue.urgencyScore <= filters.urgency.max
      );
    }

    // Filter by ward
    if (filters.ward) {
      filtered = filtered.filter(issue => 
        issue.ward.toLowerCase().includes(filters.ward.toLowerCase())
      );
    }

    setFilteredIssues(filtered);
  }, [filters, issues]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleVote = async (issueId, voteType) => {
    try {
      // Optimistic update - update UI immediately
      setIssues(prevIssues => {
        return prevIssues.map(issue => {
          if (issue._id === issueId) {
            const updatedIssue = { ...issue };
            
            // Update vote counts
            if (voteType === 'upvote') {
              updatedIssue.upvotes += 1;
            } else if (voteType === 'verify') {
              updatedIssue.verifications += 1;
            } else if (voteType === 'dispute') {
              updatedIssue.disputes += 1;
            } else if (voteType === 'resolved') {
              updatedIssue.status = 'Resolved';
            }
            
            // Recalculate urgency score
            const ageInDays = (Date.now() - new Date(updatedIssue.createdAt)) / (1000 * 60 * 60 * 24);
            const ageScore = Math.min(ageInDays * 0.5, 20);
            updatedIssue.urgencyScore = 
              (updatedIssue.upvotes * 1) + 
              (updatedIssue.verifications * 3) - 
              (updatedIssue.disputes * 3) + 
              ageScore;
            
            return updatedIssue;
          }
          return issue;
        }).sort((a, b) => b.urgencyScore - a.urgencyScore); // Re-sort by urgency
      });
      
      // Send request to server in background
      await axios.patch(`${API_URL}/${issueId}/vote`, { voteType });
      
    } catch (error) {
      console.error('Error voting:', error);
      // If server request fails, revert by fetching fresh data
      fetchIssues();
    }
  };

  const handleDelete = async (issueId) => {
    try {
      // Optimistic update - remove from UI immediately
      setIssues(prevIssues => prevIssues.filter(issue => issue._id !== issueId));
      
      // Send delete request to server in background
      await axios.delete(`${API_URL}/${issueId}`, {
        data: { userId: mockUser.id }
      });
      
    } catch (error) {
      console.error('Error deleting issue:', error);
      alert(error.response?.data?.error || 'Failed to delete issue');
      // If server request fails, revert by fetching fresh data
      fetchIssues();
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

        {/* Filter Bar */}
        <FilterBar onFilterChange={handleFilterChange} />

        {/* Issues Feed */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Issues Feed ({filteredIssues.length})
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            {filteredIssues.length === issues.length 
              ? 'Sorted by urgency score (highest first)'
              : `Showing ${filteredIssues.length} of ${issues.length} issues`
            }
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-gray-500">Loading issues...</div>
          </div>
        ) : filteredIssues.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500">
              {issues.length === 0 
                ? 'No issues reported yet. Be the first!'
                : 'No issues match your filters. Try adjusting your search.'
              }
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredIssues.map((issue) => (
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
