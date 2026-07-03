require 'rails_helper'

RSpec.describe Category, type: :model do
  before do
    described_class.destroy_all
  end

  it "requires a name" do
    category = described_class.new(name: "")

    expect(category).not_to be_valid
    expect(category.errors[:name]).to include("can't be blank")
  end

  it "requires a unique name" do
    described_class.create!(name: "Food")

    category = described_class.new(name: "food")

    expect(category).not_to be_valid
    expect(category.errors[:name]).to include("has already been taken")
  end

  it "trims whitespace from the name" do
    category = described_class.create!(name: "  Utilities  ")

    expect(category.name).to eq("Utilities")
  end
end
