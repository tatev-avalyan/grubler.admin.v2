let typeaheadDelayTimeoutId = null;

export default {
  typeaheadDelay(method) {
    if (typeaheadDelayTimeoutId) clearTimeout(typeaheadDelayTimeoutId);

    typeaheadDelayTimeoutId = setTimeout(method, 500);
  }
};
