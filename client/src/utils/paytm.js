export const post = (data) => {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = data.action;
    form.target = '_blank';

    Object.keys(data.params).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = data.params[key];
        form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
}
