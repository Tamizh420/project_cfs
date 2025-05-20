import React, { useState } from 'react';
import './Rating.css';

const Rating = () => {
    const [selectedRating, setSelectedRating] = useState(0);
    const [comment, setComment] = useState('');
    const [message, setMessage] = useState('');

    // Handle star click
    const handleStarClick = (rating) => {
        setSelectedRating(rating); // Update the rating when a star is clicked
    };

    // Handle comment change
    const handleCommentChange = (e) => {
        setComment(e.target.value); // Update the comment
    };

    // Handle submit button click
    const handleSubmit = () => {
        if (selectedRating === 0) {
            setMessage('Please select a rating'); // Alert if no rating is selected
            return;
        }
        // Here you can handle the rating submission logic (e.g., send data to a server)
        setMessage('Rating submitted successfully');
    };

    return (
        <>
            <div className="rating-container">
                <h3>Rate this page</h3>
                <div className="stars">
                    {[1, 2, 3, 4, 5].map((rating) => (
                        <span
                            key={rating}
                            className={`star${rating <= selectedRating ? 'selected' : ''}`}
                            onClick={() => handleStarClick(rating)} // Set rating when star is clicked
                        >
                            &#9733; {/* Unicode star character */}
                        </span>
                    ))}
                </div>
                <textarea
                    className="comment-box"
                    value={comment}
                    onChange={handleCommentChange}
                    placeholder="Leave a comment..."
                    rows="4"
                    cols="50"
                ></textarea> {/* Closing tag for textarea */}
                <button className="submit-rating" onClick={handleSubmit}>Submit Rating</button>
                {message && <p >{message}</p>} {/* Display feedback message */}
            </div>
        </>);
};

export default Rating;