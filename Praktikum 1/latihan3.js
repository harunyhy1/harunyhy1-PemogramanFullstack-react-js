const User = {
    name: 'Harun yahya',
    age: 23,
    major: 'information'
};

console.log(User.name, User['age']);

const req = {
    body: {
        nama: "harun yahya",
        umur: 19,
        jurusan: "teknik informatika"
    },
};

console.log(req.body);