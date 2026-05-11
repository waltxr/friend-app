class Users::SessionsController < Devise::SessionsController
  respond_to :json

  def create
    user = warden.authenticate(auth_options)

    if user
      sign_in(resource_name, user)

      render json: {
        status: {
          code: 200,
          message: "Logged in successfully."
        },
        data: {
          id: user.id,
          email: user.email
        }
      }, status: :ok
    else
      render json: {
        status: {
          code: 401,
          message: "Invalid email or password."
        }
      }, status: :unauthorized
    end
  end

  def destroy
    sign_out(resource_name)

    render json: {
      status: 200,
      message: "Logged out successfully."
    }, status: :ok
  end
end
