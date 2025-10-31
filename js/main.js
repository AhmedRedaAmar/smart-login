var signupPage = document.getElementById('signupPage');
var loginPage = document.getElementById('loginPage');
var homePage = document.getElementById('homePage');

// دالة لعرض صفحة معينة وإخفاء الباقي
function showPage(page) {
  signupPage.style.display = 'none';
  loginPage.style.display = 'none';
  homePage.style.display = 'none';
  page.style.display = 'block';
}

// عند فتح الموقع، نتحقق هل المستخدم داخل أم لا
var isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
if (isLoggedIn) {
  showPage(homePage);
  var user = JSON.parse(localStorage.getItem('user'));
  document.getElementById('userName').textContent = user?.name || 'User';
} else {
  showPage(signupPage);
}

// التنقل بين SignUp و Login
document.getElementById('goToLogin').onclick = () => showPage(loginPage);
document.getElementById('goToSignup').onclick = () => showPage(signupPage);

// إنشاء حساب
document.getElementById('signupBtn').onclick = () => {
  var name = document.getElementById('signupName').value.trim();
  var email = document.getElementById('signupEmail').value.trim();
  var password = document.getElementById('signupPassword').value.trim();

  if (!name || !email || !password) return alert(' please fill the fiede!');
  var user = { name, email, password };
  localStorage.setItem('user', JSON.stringify(user));
  alert('Account created successfully');
  showPage(loginPage);
};

// تسجيل الدخول
document.getElementById('loginBtn').onclick = () => {
  var email = document.getElementById('loginEmail').value.trim();
  var password = document.getElementById('loginPassword').value.trim();
  var user = JSON.parse(localStorage.getItem('user'));

  if (!user) return alert(' creat the email ');
  if (email === user.email && password === user.password) {
    localStorage.setItem('isLoggedIn', 'true');
    document.getElementById('userName').textContent = user.name;
    showPage(homePage);
  } else {
    alert('email or password is false');
  }
};

// تسجيل الخروج
document.getElementById('logoutBtn').onclick = () => {
  localStorage.setItem('isLoggedIn', 'false');
  showPage(signupPage);
}
