import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

// Fetch a single reflection by ID
export function useReflection(id: number) {
  return useQuery({
    queryKey: [api.reflections.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.reflections.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch reflection");
      return api.reflections.get.responses[200].parse(await res.json());
    },
    enabled: !!id && !isNaN(id),
  });
}

// Create a new reflection (triggers AI analysis)
export function useCreateReflection() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: { content: string }) => {
      const validated = api.reflections.create.input.parse(data);
      const res = await fetch(api.reflections.create.path, {
        method: api.reflections.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.reflections.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 500) {
          throw new Error("Our AI is taking a quick nap. Please try again!");
        }
        throw new Error("Failed to analyze reflection");
      }
      return api.reflections.create.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      // Navigate to the result page with the new ID
      setLocation(`/result/${data.id}`);
    },
    onError: (error) => {
      toast({
        title: "Oops!",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
