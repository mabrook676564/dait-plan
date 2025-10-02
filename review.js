function createStars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

function submitReview() {
  const nameInput = document.getElementById('name');
  const ratingInput = document.getElementById('rating');
  const commentInput = document.getElementById('comment');

  const name = nameInput.value.trim();
  const rating = parseInt(ratingInput.value);
  const comment = commentInput.value.trim();

  if (!name) {
    alert('Please enter your name.');
    return;
  }
  if (!comment) {
    alert('Please enter your comment.');
    return;
  }

  const reviewList = document.getElementById('review-list');

  // Create review item
  const reviewItem = document.createElement('div');
  reviewItem.className = 'review-item';

  const reviewName = document.createElement('div');
  reviewName.className = 'review-name';
  reviewName.textContent = name;

  const reviewStars = document.createElement('div');
  reviewStars.className = 'stars';
  reviewStars.textContent = createStars(rating);

  const reviewComment = document.createElement('p');
  reviewComment.textContent = comment;

  reviewItem.appendChild(reviewName);
  reviewItem.appendChild(reviewStars);
  reviewItem.appendChild(reviewComment);

  // Append new review at the top
  reviewList.insertBefore(reviewItem, reviewList.firstChild);

  // Clear inputs
  nameInput.value = '';
  ratingInput.value = 5;
  commentInput.value = '';
}

// Attach event listener to button after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const submitBtn = document.getElementById('submitReviewButton');
  submitBtn.addEventListener('click', submitReview);
});