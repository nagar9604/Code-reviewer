import { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import './index.css';
function App() {
const [code, setCode] = useState('');
const [review, setReview] = useState('');
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
const backendUrl = import.meta.env.VITE_BACKEND_URL || 'https://my-ai-reviewer-backend.onrender.com';
const handleReviewCode = async () => {
setIsLoading(true);
setReview('');
setError(null);
try {
const response = await axios.post(`${backendUrl}/api/review-code`, { code });
setReview(response.data.review);
} catch (err) {
console.error('API Error:', err);
setError('Failed to get code review. Please try again.');
} finally {
setIsLoading(false);
}
};
return (
<div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
<h1 className="text-4xl font-bold text-gray-800 mb-8">Refacto: AI Code Reviewer</h1>
<div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-6">
<h2 className="text-2xl font-semibold mb-4 text-gray-700">Paste Your Code Here</h2>
<textarea
className="w-full h-64 p-4 border border-gray-300 rounded-md resize-none
focus:outline-none focus:ring-2 focus:ring-blue-500"
placeholder="e.g., const add = (a, b) => a + b;"
value={code}
onChange={(e) => setCode(e.target.value)}
/>
<button
onClick={handleReviewCode}
disabled={isLoading || !code}
className={`mt-4 w-full py-3 px-6 rounded-md text-white font-semibold transition
duration-300 ${
isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
}`}
>
{isLoading ? 'Reviewing...' : 'Get Code Review'}
</button>
</div>
{error && (
<div className="mt-6 w-full max-w-4xl bg-red-100 border border-red-400 text-red-700
px-4 py-3 rounded relative" role="alert">
<span className="block sm:inline">{error}</span>
</div>
)}
{review && (
<div className="mt-6 w-full max-w-4xl bg-white rounded-lg shadow-lg p-6">
<h2 className="text-2xl font-semibold mb-4 text-gray-700">AI Review</h2>
<div className="bg-gray-50 p-4 rounded-md border border-gray-200 prose
max-w-none">
<ReactMarkdown>{review}</ReactMarkdown>
</div>
</div>
)}
</div>
);
}
export default App;