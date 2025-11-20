import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Register = () => {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const onFormSubmit = (data) => {
    toast.success("form submitted!");
    console.log(data);
    reset();
    navigate("/login");
  }
  console.log(watch("name"));

  return (
    <div className="py-12 px-12">
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="max-w-4xl mx-auto p-6 border-2 rounded-2xl shadow-md space-y-4"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
              pattern: {
                value: /^[A-Za-z ]+$/,
                message: "Name must contain only alphabets and spaces",
              },
            })}
            type="text"
            placeholder="Enter Your Name"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              type="email"
              placeholder="Enter Email Address"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Phone number must be 10 digits",
                },
              })}
              type="text"
              placeholder="Enter Phone Number"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Course & Branch */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Course</label>
            <select
              {...register("course", { required: "Please select a course" })}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Course</option>
              <option value="Cloud">Cloud</option>
              <option value="Java">Java</option>
              <option value="Python">Python</option>
              <option value="Data Science">Data Science</option>
              <option value="Generative AI">Generative AI</option>
            </select>
            {errors.course && <p className="text-red-500">{errors.course.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Branch</label>
            <select
              {...register("center", { required: "Please select a branch" })}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Branch</option>
              <option value="Noida Sector 16">Noida Sector 16</option>
              <option value="Gurugram">Gurugram</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Faridabad">Faridabad</option>
            </select>
            {errors.center && <p className="text-red-500">{errors.center.message}</p>}
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Address</label>
          <textarea
            {...register("address", {
              required: "Address is required",
              minLength: { value: 5, message: "Address must be at least 5 characters" },
            })}
            rows={2}
            placeholder="Enter Address"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.address && <p className="text-red-500">{errors.address.message}</p>}
        </div>

        {/* City & Country */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">City</label>
            <input
              {...register("city", {
                required: "City is required",
                pattern: {
                  value: /^[A-Za-z ]+$/,
                  message: "City must contain only letters",
                },
              })}
              type="text"
              placeholder="Enter City Name"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.city && <p className="text-red-500">{errors.city.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Country</label>
            <input
              {...register("country", {
                required: "Country is required",
              })}
              type="text"
              placeholder="Enter Country Name"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.country && <p className="text-red-500">{errors.country.message}</p>}
          </div>
        </div>

        {/* Zip & Amount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Zipcode</label>
            <input
              {...register("zipcode", {
                required: "Zipcode is required",
                pattern: {
                  value: /^[0-9]{5,6}$/,
                  message: "Zipcode must be 5-6 digits",
                },
              })}
              type="text"
              placeholder="Enter ZIP Code"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.zipcode && <p className="text-red-500">{errors.zipcode.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Amount</label>
            <input
              {...register("amount", {
                required: "Amount is required",
                min: { value: 1, message: "Amount must be at least 1" },
              })}
              type="number"
              placeholder="Enter Amount"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.amount && <p className="text-red-500">{errors.amount.message}</p>}
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full md:w-auto px-6 py-2 rounded-lg bg-blue-600 text-white font-medium 
                       hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
