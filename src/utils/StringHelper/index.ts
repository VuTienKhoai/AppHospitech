import queryString from 'query-string';

/**
 * @description Convert object thành query trên url
 */
export const stringifyQuery = (object: object) => {
  return queryString.stringify(object, {
    skipEmptyString: true,
    skipNull: true,
  });
};

export const stringifyWithParamsKey = (params: Record<string, any>) => {
  const queryParts = Object.entries(params).map(
    ([key, value]) =>
      `params[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`,
  );
  return queryParts.join('&');
};
