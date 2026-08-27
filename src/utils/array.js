function asArray(o) {
    if (Array.isArray(o)) {
        return o;
    } else {
        return [o];
    }
}

function concatOrJoin(item, o) {
    if (Array.isArray(o)) {
        return o.concat(item);
    } else {
        return [o, item];
    }
}

export {
    asArray,
    concatOrJoin
};