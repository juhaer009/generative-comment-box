document.getElementById('comment-btn')
    .addEventListener('click',function (){ 
        const commentBox = document.getElementById('text-box');
        const newComment = commentBox.value;
        const commentElement = document.createElement('p');
        commentElement.innerText = newComment;
        commentElement.classList.add('comment-box');
        document.getElementById('comment-conatiner').appendChild(commentElement);
        commentBox.value = '';        
    })