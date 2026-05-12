contactForm.addEventListener('submit', (e) => {
        if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || messageInput.value.trim() === '') {
            alert('Vui lòng điền đầy đủ thông tin!');
            e.preventDefault();
        } else {
            alert('Gửi thành công!');
        }
    });
});