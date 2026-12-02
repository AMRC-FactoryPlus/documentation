export function useHistory () {
    return {push: href => { window.location.href = href; }};
}
