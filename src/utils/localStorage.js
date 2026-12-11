const getLocal = (key) => {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
}

const setLocal = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
}

const changeAllUsers = (favorites, curUser, setCurUser) => {
    const users = getLocal("users") || [];
    const newCurUser = { ...curUser, favorites };

    setLocal("users", users.map(obj => obj.email === curUser.email ? newCurUser : obj));
    setCurUser(newCurUser);
}

export { getLocal, setLocal, changeAllUsers };
