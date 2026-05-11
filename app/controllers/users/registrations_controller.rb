class Users::RegistrationsController < Devise::RegistrationsController
  respond_to :json

  def create
    user = User.new(user_params)

    if user.save
      sign_in(resource_name, user)

      render json: {
        status: {
          code: 200,
          message: "Signed up successfully."
        },
        data: {
          id: user.id,
          email: user.email
        }
      }, status: :ok
    else
      render json: {
        status: {
          message: user.errors.full_messages
        }
      }, status: :unprocessable_entity
    end
  end

  private

  def user_params
    params.require(:user).permit(
      :email,
      :password,
      :password_confirmation
    )
  end
end
