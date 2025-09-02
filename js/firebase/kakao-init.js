Kakao.init('0917afdee36a4c198f463a173c7cdafc');
Kakao.isInitialized();

console.log(Kakao.isInitialized());

document.getElementById("kakao-login-btn").addEventListener('click', () => {
    Kakao.Auth.authorize({
        redirectUri: 'https://withmyload-create.github.io/auth-demo/kakao-callback.html'
    })
})