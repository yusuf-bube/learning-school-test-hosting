class ApiClient<T> {
  endPoint: string;
  constructor(endPoint: string) {
    this.endPoint = endPoint;
  }
  baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";

  get = async (): Promise<T> => {
    const fullURL = `${this.baseURL.replace(/\/$/, "")}/${this.endPoint.replace(/^\//, "")}`;
    const response = await fetch(fullURL, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json() as Promise<T>;
  };

  getAll = async (): Promise<T[]> => {
    const fullURL = `${this.baseURL.replace(/\/$/, "")}/${this.endPoint.replace(/^\//, "")}`;
    const response = await fetch(fullURL, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json() as Promise<T[]>;
  };
}

export default ApiClient;
