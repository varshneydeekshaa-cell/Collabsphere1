async function testConnection() {
  // Try to fetch data from a table (replace 'projects' with your table name)
  const { data, error } = await supabase
    .from('projects') 
    .select('*')

  if (error) {
    console.error('Supabase connection error:', error.message)
  } else {
    console.log('Successfully connected to Supabase! Here is your data:', data)
  }
}

// Run the function when the page loads
testConnection()