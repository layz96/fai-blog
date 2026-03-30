module.exports = {
  apps: [
    {
      name: "fai-blog",
      script: "node_modules/.bin/next",
      args: "start -p 3001",
      cwd: "/var/www/fai-blog",
      env: {
        NODE_ENV: "production",
        NEXT_PUBLIC_SUPABASE_URL: "https://cxvkgaklagvqdpqcleou.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "",
      },
    },
  ],
};
